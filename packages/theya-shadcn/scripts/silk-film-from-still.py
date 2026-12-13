# Usage (from packages/theya-shadcn): python3 scripts/silk-film-from-still.py <tone> [<tone> ...]
# Renders public/asset-examples/video/silk-slow-zoom-<tone>.mp4 and -poster.jpg
# from backgrounds/silk-ribbons-<tone>.webp: the same slow centred zoom as
# silk-slow-zoom.mp4 (6 s, 30 fps, 1280x548, scale 0.7225 -> 0.7725, eased).
import os, sys, subprocess, numpy as np, cv2
ROOT = os.path.join(os.path.dirname(__file__), '..', 'public', 'asset-examples')
W, H, FPS, N = 1280, 548, 30, 180
S0, S1 = 0.7225, 0.7725
for tone in sys.argv[1:]:
    src = cv2.imread(f'{ROOT}/backgrounds/silk-ribbons-{tone}.webp')
    sh, sw = src.shape[:2]
    def frame(i):
        t = i / (N - 1)
        s = S0 + (S1 - S0) * (t * t * (3 - 2 * t))  # smoothstep
        # centre of the still maps to the centre of the frame
        m = np.float32([[s, 0, W / 2 - s * sw / 2], [0, s, H / 2 - s * sh / 2]])
        return cv2.warpAffine(src, m, (W, H), flags=cv2.INTER_AREA if s < 1 else cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    out = f'{ROOT}/video/silk-slow-zoom-{tone}'
    cv2.imwrite(f'{out}-poster.jpg', frame(0), [cv2.IMWRITE_JPEG_QUALITY, 85])
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                           '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '28', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', f'{out}.mp4'], stdin=subprocess.PIPE)
    for i in range(N):
        ff.stdin.write(frame(i).tobytes())
    ff.stdin.close(); ff.wait()
