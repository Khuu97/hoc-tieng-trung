import json,re,sys
src,hsk,out=sys.argv[1:4]
lv={}
for x in json.load(open(hsk,encoding='utf-8')):
    n=[int(l.split('-')[1]) for l in x['level'] if l.startswith('newest-')]
    if n: lv[x['simplified']]=min(n)
BAD=re.compile(r'tình dục|giao cấu|giao hợp|mại dâm|gái điếm|đĩ\b|điếm\b|khiêu dâm|dâm\b|thủ dâm|âm đạo|âm hộ|dương vật|quan hệ ba người|làm tình|hiếp dâm|cưỡng hiếp|loạn luân|thô tục|chửi thề|tinh dịch|cực khoái|\bsex\b|ấu dâm|kích dục|hậu môn|con cặc|\blồn\b|\bđụ\b|\bđịt\b',re.I)
core=[];rest=[];bad=0
for line in open(src,encoding='utf-8'):
    m=re.match(r'^(\S+) (\S+) \[([^\]]*)\] /(.*)/\s*$',line)
    if line.startswith('#') or not m: continue
    t,s,p,d=m.groups()
    if BAD.search(d): bad+=1;continue
    d=d.replace('\t',' ').replace('/','; ')
    d=re.sub(r'(?<=[㐀-鿿])\|[㐀-鿿]+','',d)
    row='\t'.join([s,'' if t==s else t,p,d,str(lv.get(s,''))])
    (core if s in lv else rest).append(row)
open(out+'/core.txt','w',encoding='utf-8').write('\n'.join(core))
open(out+'/full.txt','w',encoding='utf-8').write('\n'.join(rest))
print(len(core),len(rest),'bo',bad,'hsk thieu',len(set(lv)-{r.split('\t')[0] for r in core}))
