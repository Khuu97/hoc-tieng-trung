#!/usr/bin/env python3
"""Tạo mp3 tiếng Anh còn thiếu cho en/audio. Dùng: node tools/list_speak.js > /tmp/speak.json; python3 tools/make_audio.py
Kokoro multi-lang v1.1 (sherpa-onnx) + kiểm tra bằng whisper tiny.en. Cần ffmpeg."""
import json, os, re, subprocess, sys, wave
import numpy as np, sherpa_onnx
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from asrnorm import ok, words, spoken
TTS = os.environ.get('TTS_DIR', '/tmp/tts')
K = TTS + '/kokoro-multi-lang-v1_1'; W = TTS + '/sherpa-onnx-whisper-tiny.en'
OUT = os.path.join(os.path.dirname(__file__), '..', 'en', 'audio')
os.makedirs(OUT, exist_ok=True)
items = json.load(open(sys.argv[1] if len(sys.argv) > 1 else '/tmp/speak.json'))
# bổ sung từ biến thể (số nhiều, -ed, 's) còn thiếu trong lexicon, suy ra từ từ gốc
LEX = K + '/lexicon-us-en.txt'; LEX2 = TTS + '/lexicon-us-en-ext.txt'
lex = {}
for ln in open(LEX, encoding='utf-8'):
    p = ln.rstrip('\n').split(' ', 1)
    if len(p) == 2: lex.setdefault(p[0], p[1])
extra = {}
VOICELESS = set('p t k f θ'.split())
def add(w):
    if w in lex or w in extra: return
    cands = []
    if w.endswith("'s"): cands.append((w[:-2], 'poss'))
    if w.endswith('ies'): cands.append((w[:-3] + 'y', 'pl'))
    if w.endswith('es'): cands.append((w[:-2], 'pl'))
    if w.endswith('s'): cands.append((w[:-1], 'pl'))
    if w.endswith('ed'): cands += [(w[:-2], 'ed'), (w[:-1], 'ed')]
    for b, kind in cands:
        if b in lex:
            ph = lex[b].split(); last = ph[-1]
            if kind in ('pl', 'poss'):
                suf = ['ɪ', 'z'] if last in ('s', 'z', 'ʃ', 'ʒ', 'ʧ', 'ʤ') else (['s'] if last in VOICELESS else ['z'])
            else:
                suf = ['ɪ', 'd'] if last in ('t', 'd') else (['t'] if last in VOICELESS else ['d'])
            extra[w] = ' '.join(ph + suf); return
for it in items:
    for w in re.findall(r"[a-z']+", spoken(it['text']).lower()): add(w)
# tên riêng Việt: phiên âm tay (Ho Chi Minh -> ho chee min; Phu Xuan -> foo swan)
extra.update({'chee': 'ʧ ˈ i', 'foo': 'f ˈ u'})
with open(LEX2, 'w', encoding='utf-8') as f:
    f.write(open(LEX, encoding='utf-8').read())
    for w, ph in extra.items(): f.write(w + ' ' + ph + '\n')
print('them tu vao lexicon:', len(extra))
tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(
    kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(model=K+'/model.onnx', voices=K+'/voices.bin', tokens=K+'/tokens.txt',
        lexicon=LEX2, data_dir=K+'/espeak-ng-data', dict_dir=K+'/dict'), num_threads=4)))
asr = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=W+'/tiny.en-encoder.int8.onnx', decoder=W+'/tiny.en-decoder.int8.onnx', tokens=W+'/tiny.en-tokens.txt', language='en', task='transcribe', num_threads=4)
def short_ok(t):
    w = words(t)
    return len(w) <= 2 and all(x in lex for x in w)
def synth(text, sid, spd):
    g = tts.generate(spoken(text), sid=sid, speed=spd)
    return np.array(g.samples, dtype=np.float32), g.sample_rate
def hear(s, sr):
    if len(s) < 1600: return ''
    st = asr.create_stream(); st.accept_waveform(sr, s); asr.decode_stream(st); return st.result.text
done = bad = 0; fails = []
for it in items:
    path = os.path.join(OUT, it['file'])
    if os.path.exists(path): continue
    text = it['text']; best = None
    for sid in (0, 1, 2):
        for spd in (0.9, 1.0):
            s, sr = synth(text, sid, spd)
            if best is None: best = (s, sr)
            if short_ok(text) or ok(text, hear(s, sr)): best = (s, sr); break
        else: continue
        break
    else:
        fails.append(text); bad += 1
    s, sr = best
    wav = '/tmp/_t.wav'
    with wave.open(wav, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(s, -1, 1) * 32767).astype('<i2').tobytes())
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,apad=pad_dur=0.25,loudnorm=I=-16:TP=-1.5', '-ac', '1', '-ar', '24000', '-b:a', '64k', path], check=True)
    done += 1
print('tao', done, 'khong dat ASR', bad)
for f in fails: print(' ?', f)
