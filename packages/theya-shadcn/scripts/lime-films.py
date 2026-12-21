# Usage (from packages/theya-shadcn): python3 scripts/lime-films.py
# Renders public/asset-examples/video/lime/<name>.mp4 and <name>-poster.jpg from
# Maria's lime stills (asset-examples/lime/<name>.webp, 21.12.2026): the same
# size and pace as the silk films (6 s, 30 fps, 1280x548, eased), each with
# a slow move that suits the picture — a zoom, a drift, a turn.
import os, subprocess, numpy as np, cv2

ROOT = os.path.join(os.path.dirname(__file__), '..', 'public', 'asset-examples')
W, H, FPS, N = 1280, 548, 30, 180

# name: (scale from, scale to, dx from->to as a share of W, dy as a share of H, degrees from->to)
MOVES = {
    'liquid-chrome': ((0.86, 0.92), (0, 0), (0, 0), (0, 0)),
    'fluted-glass': ((0.90, 0.90), (0.05, -0.05), (0, 0), (0, 0)),
    'motion-blur': ((0.92, 0.92), (0.06, -0.06), (0, 0), (0, 0)),
    'parametric-waves': ((0.86, 0.91), (0, 0), (0, 0), (-1.5, 1.5)),
    'digital-mesh': ((0.86, 0.90), (0, 0), (0.06, -0.06), (0, 0)),
    'ribbed-metal': ((0.92, 0.92), (0, 0), (0.07, -0.07), (0, 0)),
    'architectural-folds': ((0.86, 0.91), (0.03, -0.03), (0, 0), (0, 0)),
}

def ease(t):
    return t * t * (3 - 2 * t)  # smoothstep

os.makedirs(f'{ROOT}/video/lime', exist_ok=True)
for name, ((s0, s1), (x0, x1), (y0, y1), (r0, r1)) in MOVES.items():
    src = cv2.imread(f'{ROOT}/lime/{name}.webp')
    sh, sw = src.shape[:2]

    def frame(i):
        t = ease(i / (N - 1))
        s, dx, dy, deg = s0 + (s1 - s0) * t, (x0 + (x1 - x0) * t) * W, (y0 + (y1 - y0) * t) * H, r0 + (r1 - r0) * t
        # The still's centre goes to the frame's centre (plus the drift), scaled and turned about it.
        m = cv2.getRotationMatrix2D((sw / 2, sh / 2), deg, s)
        m[0, 2] += W / 2 - sw / 2 + dx
        m[1, 2] += H / 2 - sh / 2 + dy
        return cv2.warpAffine(src, m, (W, H), flags=cv2.INTER_AREA if s < 1 else cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)

    out = f'{ROOT}/video/lime/{name}'
    cv2.imwrite(f'{out}-poster.jpg', frame(0), [cv2.IMWRITE_JPEG_QUALITY, 85])
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                           '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '28', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', f'{out}.mp4'], stdin=subprocess.PIPE)
    for i in range(N):
        ff.stdin.write(frame(i).tobytes())
    ff.stdin.close()
    ff.wait()
    print(name, os.path.getsize(f'{out}.mp4'))
