import re
SMALL={'a','an','the','or','of','to','in','on','at','for','by','as','but','if','nor','vs','via','per','is'}
SMALL-= {'is'}
def tc(s):
    s=s.replace(' and ',' & ').replace(', &',' &')
    out=[]
    for i,w in enumerate(s.split(' ')):
        core=w.lower().strip('.,—–-:;!?()\'"')
        if i>0 and core in SMALL and not out[-1].endswith(('—',':')): out.append(w.lower())
        else: out.append(w[:1].upper()+w[1:] if w else w)
    out=['-'.join(p[:1].upper()+p[1:] if (p.lower() not in SMALL or j==len(w.split('-'))-1) else p for j,p in enumerate(w.split('-'))) if '-' in w else w for w in out]
    return ' '.join(out)
def split(t):
    t=t.replace('’',"'")
    if ' — ' in t: a,b=t.split(' — ',1)
    else: a,b=t,''
    a=tc(a.strip()); b=tc(b.strip())
    if b: b=b[0].upper()+b[1:]
    return a.replace("'",'’'), b.replace("'",'’')
