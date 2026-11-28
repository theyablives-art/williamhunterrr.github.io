import React, { useEffect, useState } from 'react';
import { IaaCrest } from './IaaCrest';

const AGENT_ASSET_PATH = '/src/assets/images/william_hunter_front_pose_1795881824514.jpg';

interface AgentCutoutProps {
  alt: string;
  clickPrompt: string;
  isCvOpen: boolean;
  onClick: () => void;
}

/**
 * Extracts a crisp transparent cutout from the cel-shaded dark-navy render
 * using an edge-connected BFS flood fill that distinguishes the deep navy
 * backdrop (blue channel dominance) from the crisp dark ink contour linework.
 */
function useTransparentAgentUrl(src: string): { url: string | null; failed: boolean } {
  const [url, setUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;

    img.onload = () => {
      if (!active) return;
      try {
        const canvas = document.createElement('canvas');
        const w = img.naturalWidth || 768;
        const h = img.naturalHeight || 1024;
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          setUrl(src);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;

        const visited = new Uint8Array(w * h);
        const isBg = new Uint8Array(w * h);
        const queue = new Int32Array(w * h);
        let head = 0;
        let tail = 0;

        // Reference top-left background pixel
        const r0 = data[0];
        const g0 = data[1];
        const b0 = data[2];

        const isBackgroundPixel = (idx: number, pr: number, pg: number, pb: number) => {
          const off = idx * 4;
          const r = data[off];
          const g = data[off + 1];
          const b = data[off + 2];

          const distFromOrigin = Math.abs(r - r0) + Math.abs(g - g0) + Math.abs(b - b0);
          const distFromNeighbor = Math.abs(r - pr) + Math.abs(g - pg) + Math.abs(b - pb);

          // Protect crisp neutral black ink outline (where b - r is small) from being keyed out
          const hasNavyTint = b - r >= 7;
          return hasNavyTint && distFromOrigin < 24 && distFromNeighbor < 12;
        };

        const enqueue = (x: number, y: number, pr: number, pg: number, pb: number) => {
          const idx = y * w + x;
          if (visited[idx]) return;
          visited[idx] = 1;
          if (isBackgroundPixel(idx, pr, pg, pb)) {
            isBg[idx] = 1;
            queue[tail++] = idx;
          }
        };

        for (let x = 0; x < w; x++) {
          enqueue(x, 0, r0, g0, b0);
        }
        for (let y = 0; y < h; y++) {
          const leftOff = y * w * 4;
          enqueue(0, y, data[leftOff], data[leftOff + 1], data[leftOff + 2]);
          const rightOff = (y * w + (w - 1)) * 4;
          enqueue(w - 1, y, data[rightOff], data[rightOff + 1], data[rightOff + 2]);
        }

        while (head < tail) {
          const idx = queue[head++];
          const x = idx % w;
          const y = (idx - x) / w;
          const off = idx * 4;
          const pr = data[off];
          const pg = data[off + 1];
          const pb = data[off + 2];

          if (x > 0) enqueue(x - 1, y, pr, pg, pb);
          if (x < w - 1) enqueue(x + 1, y, pr, pg, pb);
          if (y > 0) enqueue(x, y - 1, pr, pg, pb);
          if (y < h - 1) enqueue(x, y + 1, pr, pg, pb);
        }

        // Clean anti-aliased edge transition preserving dark ink contours
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const idx = y * w + x;
            const off = idx * 4;
            if (isBg[idx]) {
              data[off + 3] = 0;
            } else {
              let bgNeighbors = 0;
              if (x > 0 && isBg[idx - 1]) bgNeighbors++;
              if (x < w - 1 && isBg[idx + 1]) bgNeighbors++;
              if (y > 0 && isBg[idx - w]) bgNeighbors++;
              if (y < h - 1 && isBg[idx + w]) bgNeighbors++;
              if (bgNeighbors > 0) {
                data[off] = Math.round(data[off] * 0.55 + 2 * 0.45);
                data[off + 1] = Math.round(data[off + 1] * 0.55 + 6 * 0.45);
                data[off + 2] = Math.round(data[off + 2] * 0.55 + 17 * 0.45);
                data[off + 3] = bgNeighbors >= 2 ? 150 : 215;
              }
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);
        const pngDataUrl = canvas.toDataURL('image/png');
        if (active) setUrl(pngDataUrl);
      } catch {
        if (active) setUrl(src);
      }
    };

    img.onerror = () => {
      if (active) setFailed(true);
    };

    return () => {
      active = false;
    };
  }, [src]);

  return { url, failed };
}

export const AgentCutout: React.FC<AgentCutoutProps> = ({
  alt,
  clickPrompt,
  isCvOpen,
  onClick,
}) => {
  const { url, failed } = useTransparentAgentUrl(AGENT_ASSET_PATH);

  return (
    <div className="relative flex flex-col items-center justify-end select-none">
      {/* Ultra-dark obsidian shadow aura matching #020611 background */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-4 top-8 bottom-12 rounded-full blur-3xl transition-opacity duration-500 ${
          isCvOpen ? 'opacity-35 bg-[#040B18]' : 'opacity-50 bg-[#040B18]'
        }`}
      />

      <button
        type="button"
        onClick={onClick}
        aria-label={clickPrompt}
        className="group relative flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A45A] rounded-sm cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1"
      >
        {/* Subtle Gold Hover Glow Aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-8 rounded-full bg-radial from-[#C5A45A]/15 via-[#040B18]/40 to-transparent opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        />

        {failed ? (
          <div className="w-[280px] sm:w-[340px] lg:w-[400px] aspect-[3/4] flex flex-col items-center justify-center border border-[#C5A45A]/30 bg-[#040B18]/90 p-8 text-center">
            <IaaCrest size={72} className="mb-4" />
            <p className="font-display text-xl tracking-wider text-[#F1F3F7]">WILLIAM HUNTER</p>
            <p className="text-xs tracking-[0.2em] text-[#C5A45A] mt-1">IAA INTELLIGENCE AGENT (M.T)</p>
          </div>
        ) : (
          <div className="relative w-[280px] sm:w-[340px] md:w-[380px] lg:w-[440px] xl:w-[480px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
            <img
              src={url ?? AGENT_ASSET_PATH}
              alt={alt}
              referrerPolicy="no-referrer"
              draggable={false}
              style={{
                maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 86%, rgba(0,0,0,0) 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 86%, rgba(0,0,0,0) 100%)',
              }}
              className="w-full h-auto object-contain drop-shadow-[0_14px_34px_rgba(2,6,17,0.95)] group-hover:drop-shadow-[0_14px_38px_rgba(197,164,90,0.22)] transition-[filter] duration-300"
            />
          </div>
        )}

        {/* Interactive Prompt Below Operative */}
        <div className="relative z-10 -mt-2 flex flex-col items-center gap-1.5 pb-1">
          <span className="h-[1px] w-16 bg-gradient-to-r from-transparent via-[#C5A45A]/75 to-transparent transition-all duration-300 group-hover:w-28 group-hover:via-[#C5A45A]" />
          <span className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-[#C5A45A] group-hover:text-[#F1F3F7] transition-colors duration-200 whitespace-nowrap px-3 py-1 bg-[#020611]/92 border border-[#C5A45A]/35 group-hover:border-[#C5A45A]">
            {clickPrompt}
          </span>
        </div>
      </button>
    </div>
  );
};
