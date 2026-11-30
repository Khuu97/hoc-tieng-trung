#!/usr/bin/env python3
"""Nghe lại mp3 bằng whisper tiny.en, chuyển file không khớp chữ sang /tmp/audio_fail để tạo lại. Dùng: python3 tools/verify_audio.py [speak.json]"""
import json, os, subprocess, sys, shutil
import numpy as np, sherpa_onnx
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from asrnorm import ok, words
LEX=set(l.split(' ',1)[0] for l in open(os.environ.get('TTS_DIR','/tmp/tts')+'/kokoro-multi-lang-v1_1/lexicon-us-en.txt',encoding='utf-8'))
TTS = os.environ.get('TTS_DIR', '/tmp/tts'); W = TTS + '/sherpa-onnx-whisper-tiny.en'
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'en', 'audio'); FAIL = '/tmp/audio_fail'; os.makedirs(FAIL, exist_ok=True)
items = json.load(open(sys.argv[1] if len(sys.argv) > 1 else '/tmp/speak.json'))
asr = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=W+'/tiny.en-encoder.int8.onnx', decoder=W+'/tiny.en-decoder.int8.onnx', tokens=W+'/tiny.en-tokens.txt', language='en', task='transcribe', num_threads=2)
good = bad = 0
for it in items:
    p = os.path.join(OUT, it['file'])
    if not os.path.exists(p): continue
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', p, '-f', 's16le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout
    s = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768
    st = asr.create_stream(); st.accept_waveform(16000, s); asr.decode_stream(st); hyp = st.result.text
    w = words(it['text'])
    if (len(w) <= 2 and all(x in LEX for x in w)) or ok(it['text'], hyp): good += 1
    else:
        bad += 1; shutil.move(p, os.path.join(FAIL, it['file'])); print('FAIL:', it['text'], '=>', hyp.strip())
print('dat', good, 'khong dat', bad)
