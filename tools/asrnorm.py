import re
from num2words import num2words
ALIAS = {'herring': 'haring', 'hearing': 'haring', 'harry': 'haring', 'herrings': 'harings', 'harings': 'harings', 'harring': 'haring', 'aids': 'aids', 'aid': 'aids', 'currie': 'curie', 'curry': 'curie', 'kuri': 'curie', 'cure': 'curie', 'chee': 'chi', 'minh': 'min', 'foo': 'phu', 'swan': 'xuan', 'swann': 'xuan'}
_ORD = {}
for _n in range(1, 101):
    _ORD[num2words(_n, to='ordinal')] = num2words(_n)
_ORD.update({'first': 'one', 'second': 'two', 'third': 'three'})
def _num(m):
    s = m.group(0).replace(',', '')
    try: n = int(s)
    except ValueError: return s
    if 1000 <= n <= 2099 and len(s) == 4 and n % 1000 != 0 and not (2000 <= n <= 2009): return num2words(n, to='year')
    return num2words(n)
def spoken(t):
    """Văn bản đưa vào máy đọc: số, viết tắt đổi thành chữ để không bị bỏ sót."""
    t = t.replace('—', ', ').replace('→', ', ').replace('"', '').replace('↔', ' and ')
    t = re.sub(r'Ho Chi Minh', 'Ho Chee Min', t); t = re.sub(r'Phu Xuan', 'Foo Swan', t)
    t = re.sub(r'\bNYC\b', 'N Y C', t); t = re.sub(r'\bUSA\b', 'U S A', t); t = re.sub(r'\bK\b', 'thousand', t)
    t = re.sub(r'(\d+)(st|nd|rd|th)\b', lambda m: num2words(int(m.group(1)), to='ordinal'), t)
    t = re.sub(r'\d[\d,]*', _num, t)
    return t
def words(t):
    t = spoken(t).lower().replace('’', "'").replace('-', ' ')
    out = []
    for w in re.findall(r"[a-z']+", t):
        w = _ORD.get(w, w); w = ALIAS.get(w, w)
        out.append(w)
    return out
def ok(src, hyp):
    a, b = words(src), words(hyp)
    if not a: return True
    hit = sum(1 for w in a if w in b)
    return hit >= len(a) - (1 if len(a) >= 9 else 0) - (len(a) // 15)
