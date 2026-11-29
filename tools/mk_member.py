#!/usr/bin/env python3
"""產生會員百寶箱加密資料 yl-member-data.json。
用法：python3 tools/mk_member.py <members.json> <codes.json>
members.json、codes.json 是私人資料，不放進 repo。
每位夥伴的資料用自己專屬代碼（AES-GCM, key=SHA256('ylm:'+code)）加密，
沒有代碼的人看不到內容。"""
import json, sys, os, secrets, hashlib, base64
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
src, codef = sys.argv[1], sys.argv[2]
d = json.load(open(src, encoding='utf-8'))
codes = json.load(open(codef, encoding='utf-8')) if os.path.exists(codef) else {}
ALPH = 'abcdefghjkmnpqrstuvwxyz23456789'
for p in d['people']:
    if p['name'] not in codes:
        codes[p['name']] = ''.join(secrets.choice(ALPH) for _ in range(8))
json.dump(codes, open(codef, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
recs = {}
for p in d['people']:
    c = codes[p['name']]
    key = hashlib.sha256(('ylm:' + c).encode()).digest()
    rid = hashlib.sha256(('id:' + c).encode()).hexdigest()[:16]
    iv = os.urandom(12)
    body = dict(p, pay=d['pay'], stages=d['stages'], orders=d['orders'], updated=d['updated'])
    ct = AESGCM(key).encrypt(iv, json.dumps(body, ensure_ascii=False).encode(), None)
    recs[rid] = {'iv': base64.b64encode(iv).decode(), 'ct': base64.b64encode(ct).decode()}
out = {'v': 1, 'updated': d['updated'], 'recs': recs}
json.dump(out, open(os.path.join(os.path.dirname(__file__), '..', 'yl-member-data.json'), 'w'), separators=(',', ':'))
for n, c in codes.items():
    print(n, c)
