# Usage (from packages/theya-shadcn): python3 scripts/lime-films.py [--brand lime|iris]
# Renders public/asset-examples/video/<brand>/<name>.mp4 and <name>-poster.jpg from
# Maria's theme stills (asset-examples/<brand>/<name>.webp: lime 21.12.2026,
# iris 23.12.2026): the same
# size and pace as the silk films (6 s, 30 fps, 1280x548, eased), each with
# a slow move that suits the picture — a zoom, a drift, a turn.
import os, subprocess, sys, numpy as np, cv2

ROOT = os.path.join(os.path.dirname(__file__), '..', 'public', 'asset-examples')
W, H, FPS, N = 1280, 548, 30, 180

# name: (scale from, scale to, dx from->to as a share of W, dy as a share of H, degrees from->to)
LIME = {
    'liquid-chrome': ((0.86, 0.92), (0, 0), (0, 0), (0, 0)),
    'fluted-glass': ((0.90, 0.90), (0.05, -0.05), (0, 0), (0, 0)),
    'motion-blur': ((0.92, 0.92), (0.06, -0.06), (0, 0), (0, 0)),
    'parametric-waves': ((0.86, 0.91), (0, 0), (0, 0), (-1.5, 1.5)),
    'digital-mesh': ((0.86, 0.90), (0, 0), (0.06, -0.06), (0, 0)),
    'ribbed-metal': ((0.92, 0.92), (0, 0), (0.07, -0.07), (0, 0)),
    'architectural-folds': ((0.86, 0.91), (0.03, -0.03), (0, 0), (0, 0)),
}
IRIS = {
    'optical-glass': ((0.90, 0.90), (0.05, -0.05), (0, 0), (0, 0)),
    'prism-shadow': ((0.86, 0.91), (0.03, -0.03), (0, 0), (0, 0)),
    'folded-titanium': ((0.86, 0.92), (0, 0), (0, 0), (0, 0)),
    'paper-cuts': ((0.86, 0.90), (0, 0), (0.05, -0.05), (0, 0)),
    'violet-fins': ((0.92, 0.92), (0.06, -0.06), (0, 0), (0, 0)),
    'signal-lines': ((0.86, 0.91), (0, 0), (0, 0), (0, 0)),
    'light-slit': ((0.88, 0.93), (-0.03, 0.03), (0, 0), (0, 0)),
}
BRAND = sys.argv[sys.argv.index('--brand') + 1] if '--brand' in sys.argv else 'lime'
MOVES = {'lime': LIME, 'iris': IRIS}[BRAND]

def ease(t):
    return t * t * (3 - 2 * t)  # smoothstep

os.makedirs(f'{ROOT}/video/{BRAND}', exist_ok=True)
for name, ((s0, s1), (x0, x1), (y0, y1), (r0, r1)) in MOVES.items():
    src = cv2.imread(f'{ROOT}/{BRAND}/{name}.webp')
    sh, sw = src.shape[:2]

    def frame(i):
        t = ease(i / (N - 1))
        s, dx, dy, deg = s0 + (s1 - s0) * t, (x0 + (x1 - x0) * t) * W, (y0 + (y1 - y0) * t) * H, r0 + (r1 - r0) * t
        # The still's centre goes to the frame's centre (plus the drift), scaled and turned about it.
        m = cv2.getRotationMatrix2D((sw / 2, sh / 2), deg, s)
        m[0, 2] += W / 2 - sw / 2 + dx
        m[1, 2] += H / 2 - sh / 2 + dy
        return cv2.warpAffine(src, m, (W, H), flags=cv2.INTER_AREA if s < 1 else cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)

    out = f'{ROOT}/video/{BRAND}/{name}'
    cv2.imwrite(f'{out}-poster.jpg', frame(0), [cv2.IMWRITE_JPEG_QUALITY, 85])
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                           '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '28', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', f'{out}.mp4'], stdin=subprocess.PIPE)
    for i in range(N):
        ff.stdin.write(frame(i).tobytes())
    ff.stdin.close()
    ff.wait()
    print(name, os.path.getsize(f'{out}.mp4'))
