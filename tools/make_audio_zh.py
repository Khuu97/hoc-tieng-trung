#!/usr/bin/env python3
"""Tạo mp3 tiếng Trung cho zh/audio. Dùng: python3 tools/make_audio_zh.py '{"file":"hanyu","text":"汉语"}' ... hoặc file json [{"file","text"}].
Kokoro multi-lang v1.1 (sherpa-onnx), thử nhiều giọng/tốc độ, giữ giọng mà ASR paraformer-zh-small nghe ra đúng (so theo pinyin). Cần ffmpeg, pypinyin."""
import json, os, subprocess, sys, tempfile
import numpy as np, sherpa_onnx
from pypinyin import lazy_pinyin
TTS = os.environ.get('TTS_DIR', '/tmp/tts')
K = TTS + '/kokoro-multi-lang-v1_1'; P = TTS + '/sherpa-onnx-paraformer-zh-small-2024-03-09'
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'zh', 'audio')
a = sys.argv[1]
items = json.load(open(a)) if os.path.exists(a) else [json.loads(x) for x in sys.argv[1:]]
tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(
    kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(model=K+'/model.onnx', voices=K+'/voices.bin', tokens=K+'/tokens.txt',
        lexicon=K+'/lexicon-us-en.txt,'+K+'/lexicon-zh.txt', data_dir=K+'/espeak-ng-data', dict_dir=K+'/dict'),
    num_threads=2), rule_fsts=K+'/phone-zh.fst,'+K+'/date-zh.fst,'+K+'/number-zh.fst'))
asr = sherpa_onnx.OfflineRecognizer.from_paraformer(paraformer=P+'/model.int8.onnx', tokens=P+'/tokens.txt', num_threads=2)
def hear(s, sr):
    st = asr.create_stream(); st.accept_waveform(sr, s); asr.decode_stream(st); return st.result.text
def py(t): return lazy_pinyin(''.join(c for c in t if '\u4e00' <= c <= '\u9fff'))
res = {}
for it in items:
    text = it['text']; found = None
    for sid in [10, 30] + list(range(3, 58)):
        for spd in (0.8, 0.95):
            g = tts.generate(text + '。', sid=sid, speed=spd)
            s = np.array(g.samples, dtype=np.float32)
            if len(s) < 3000: continue
            if py(hear(s, g.sample_rate)) == py(text): found = (s, g.sample_rate, sid, spd); break
        if found: break
    if not found: res[it['file']] = None; print('FAIL', it); continue
    s, sr, sid, spd = found
    with tempfile.NamedTemporaryFile(suffix='.raw') as f:
        f.write((np.clip(s, -1, 1) * 32767).astype(np.int16).tobytes()); f.flush()
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', f.name, '-af',
            'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,apad=pad_dur=0.25,loudnorm=I=-16:TP=-1.5',
            '-ar', '24000', '-ac', '1', '-b:a', '64k', os.path.join(OUT, it['file'] + '.mp3')], check=True)
    res[it['file']] = (sid, spd); print('OK', it['file'], text, sid, spd)
print(sum(1 for v in res.values() if v), '/', len(res))
