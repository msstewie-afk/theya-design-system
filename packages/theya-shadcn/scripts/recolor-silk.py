# Recolor a silk photo into a theme palette (hero pattern 2, 12.12.2026).
# Usage: python3 recolor-silk.py SRC OUT "#dark,...,#light" "#glow" GLOW_AMOUNT [GLOW_GAIN]
# Recolor a silk photo into a theme palette: luminance -> palette ramp, warm highlights -> theme glow.
import sys, numpy as np, cv2
src, out, ramp, glow, glow_amt = sys.argv[1], sys.argv[2], sys.argv[3].split(','), sys.argv[4], float(sys.argv[5])
def hx(h): h=h.lstrip('#'); return np.array([int(h[i:i+2],16) for i in (4,2,0)], np.float32)  # BGR
img = cv2.imread(src, cv2.IMREAD_COLOR).astype(np.float32)
lab = cv2.cvtColor(img/255, cv2.COLOR_BGR2Lab); L = lab[...,0]/100
hsv = cv2.cvtColor(img.astype(np.uint8), cv2.COLOR_BGR2HSV).astype(np.float32)
h, s, v = hsv[...,0]*2, hsv[...,1]/255, hsv[...,2]/255
warm = np.clip(1 - np.abs(((h - 35 + 180) % 360) - 180)/30, 0, 1) * s * v   # orange/yellow highlights
warm = np.clip(cv2.GaussianBlur(warm, (0,0), 3) * float(sys.argv[6] if len(sys.argv) > 6 else 1), 0, 1)
stops = np.stack([hx(c) for c in ramp]); n = len(stops)-1
t = np.clip(L, 0, 1)*n; i = np.minimum(t.astype(int), n-1); f = (t-i)[...,None]
base = stops[i]*(1-f) + stops[i+1]*f
g = hx(glow)
res = base*(1-warm[...,None]*min(glow_amt,1)) + (g*(0.75+0.5*v[...,None]))*warm[...,None]*glow_amt
cv2.imwrite(out, np.clip(res,0,255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 82])
