"""Real levels of music and effects against the voice in the final mix, from separately mastered stems."""
import sys,json,yaml,subprocess;from pathlib import Path;import numpy as np,soundfile as sf
sys.path.insert(0,'engine');import audio_master as A,sound_design as D
S=Path(sys.argv[1]);r=next(Path('reels').glob(sys.argv[2]+'*')).resolve();job=yaml.safe_load(open(r/'job.yaml',encoding='utf-8'));m=json.load(open(r/'work/audio_meta.json',encoding='utf-8'));cfg=yaml.safe_load(open('config.yaml',encoding='utf-8'))
w=Path(m['voice_wav']);h=job['remotion']['hold_sec'];pad=S/'pad.wav';subprocess.run(['ffmpeg','-v','error','-y','-i',str(w),'-af',f'apad=pad_dur={h}',str(pad)],check=True)
blk=S/'blk2.mp4';subprocess.run(['ffmpeg','-v','error','-y','-f','lavfi','-i',f"color=black:s=64x64:r=5:d={m['duration']+h}",str(blk)],check=True)
mu,fx,ev=D.build(r,job,m);sil=S/'sil.wav';x,sr=sf.read(mu);sf.write(sil,x*0,sr)
import calm_music;rc,mu=calm_music.choose(job,{**cfg['render'],**D.MIX},m['duration']+h,r,mu);o={}
from concurrent.futures import ThreadPoolExecutor
def go(a):
    n,b,s=a;p=S/f'm_{n}.mp4';A.master_audio_and_mux(blk,{},pad,p,rc,bgm_path=b,sfx_stem=s);q=S/f'm_{n}.wav';subprocess.run(['ffmpeg','-v','error','-y','-i',str(p),'-ac','1','-ar','24000',str(q)],check=True);return n,sf.read(q)[0],A.measure_audio_qa(p,w,cfg['qa'])
for n,a,q in ThreadPoolExecutor(3).map(go,[('voice',sil,sil),('music',mu,sil),('full',mu,fx)]):o[n]=a;print(n,q)
N=min(map(len,o.values()))//1200*1200;v,mm,f=(o[k][:N] for k in('voice','music','full'))
def res(x,b):g=np.dot(b,x)/np.dot(b,b);return x-g*b
R=lambda a:np.sqrt((a.reshape(-1,1200)**2).mean(1))+1e-7
db=lambda a:20*np.log10(a);V=R(v);sp=V>np.percentile(V,60)*.25;M=R(res(mm,v));F=R(res(f,mm))
ref=db(V[sp]).mean();print('voice level dB %.1f'%ref);print('music under voice: speaking %.1f dB, pauses %.1f dB'%(np.median(db(M[sp]))-ref,np.median(db(M[~sp]))-ref))
hit=[max(db(F[max(0,int(t*20)):int(t*20)+12]))-ref for t,_ in ev if t*20<len(F)-12];print('effects peak against voice: median %.1f, min %.1f, max %.1f'%(np.median(hit),min(hit),max(hit)))
T=R(res(f,v));s=db(V[sp]/T[sp]);print('voice over everything: median %.1f, 5th pct %.1f, under 6 dB %.3f; peak %.2f'%(np.median(s),np.percentile(s,5),(s<6).mean(),abs(f).max()))
