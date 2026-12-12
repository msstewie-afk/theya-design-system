# Recolor the cream silk film and poster per theme, frame by frame (same LAB mapping as recolor.py).
# Usage (from packages/theya-shadcn): python3 scripts/recolor-silk-film.py
# Writes public/asset-examples/video/silk-slow-zoom-<tone>.mp4 and -poster.jpg.
# Shading (LAB lightness) is kept; hue and chroma are set per tone, with more
# colour in the mid-tones than in the brightest highlights.
import os, subprocess, numpy as np, cv2
VID=os.path.join(os.path.dirname(__file__),'..','public','asset-examples','video')+'/'
T = {'blue':(262,30,0.97,0),'violet':(305,30,0.97,0),'lime':(128,40,0.98,0),
     'slate':(285,16,0.95,0),'teal':(200,22,0.96,0),'orange':(60,66,0.90,-2)}
def rec(bgr,h,c,ls,lo):
    lab=cv2.cvtColor(bgr,cv2.COLOR_BGR2LAB).astype(np.float32)
    Ln=np.clip(lab[...,0]/255*100*ls+lo,0,100); w=np.clip((100-Ln)/40,0.35,1.0)
    out=np.dstack([Ln/100*255,np.cos(np.radians(h))*c*w+128,np.sin(np.radians(h))*c*w+128]).clip(0,255).astype(np.uint8)
    return cv2.cvtColor(out,cv2.COLOR_LAB2BGR)
cap=cv2.VideoCapture(VID+'silk-slow-zoom.mp4'); frames=[]
while True:
    ok,f=cap.read()
    if not ok: break
    frames.append(f)
poster=cv2.imread(VID+'silk-slow-zoom-poster.jpg')
H,W=frames[0].shape[:2]
for n,p in T.items():
    cv2.imwrite(VID+f'silk-slow-zoom-{n}-poster.jpg',rec(poster,*p),[cv2.IMWRITE_JPEG_QUALITY,85])
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','30','-i','-',
        '-c:v','libx264','-preset','veryfast','-crf','28','-pix_fmt','yuv420p','-movflags','+faststart','-an',VID+f'silk-slow-zoom-{n}.mp4'],stdin=subprocess.PIPE)
    for f in frames: ff.stdin.write(rec(f,*p).tobytes())
    ff.stdin.close(); ff.wait()

