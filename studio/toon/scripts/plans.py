import sys,subprocess,glob,os
# planche : python3 scripts/plans.py <sortie.jpg> <largeur vignette> <images...>
out,w,fs=sys.argv[1],int(sys.argv[2]),sys.argv[3:]
n=len(fs);cols=min(9,n);rows=-(-n//cols)
inp=sum([['-i',f] for f in fs],[])
flt=''.join(f"[{i}]scale={w}:-1,drawbox=x=0:y=0:w=iw:h=ih:color=black:t=2[v{i}];" for i in range(n))
lay='|'.join(f"{(i%cols)*w}_{(i//cols)*int(w*16/9)}" for i in range(n))
flt+=''.join(f"[v{i}]" for i in range(n))+f"xstack=inputs={n}:layout={lay}:fill=gray"
subprocess.run(['ffmpeg','-v','error','-y']+inp+['-filter_complex',flt,'-q:v','4',out],check=True)
