"use client";

import { useEffect, useRef, useState } from "react";

const RESHUFFLE_MS = 2800;
const SPOTLIGHT_COUNT = 20;
const SPOTLIGHT_CLASSES = ["hex-spotlight", "hex-spotlight-cyan"] as const;

function pickRandom<T>(items: T[], count: number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

/** Hex paths are hollow rings (outer + inner). Use outer only for a solid fill. */
function toSolidHexPath(d: string): string | null {
  const match = d.match(/^(.*?)Z\s*M(.*)$/is);
  if (!match) return null;
  return `M${match[2].trim()}`;
}

function clearSpotlights(root: ParentNode) {
  root.querySelectorAll("[data-spotlight]").forEach((el) => {
    const path = el as SVGPathElement;
    const originalD = path.getAttribute("data-original-d");
    const originalFillRule = path.getAttribute("data-original-fill-rule");
    const originalClipRule = path.getAttribute("data-original-clip-rule");

    path.classList.remove("hex-spotlight", "hex-spotlight-cyan");
    path.removeAttribute("data-spotlight");
    path.style.removeProperty("filter");

    if (originalD) {
      path.setAttribute("d", originalD);
      path.removeAttribute("data-original-d");
    }
    if (originalFillRule) {
      path.setAttribute("fill-rule", originalFillRule);
      path.removeAttribute("data-original-fill-rule");
    } else {
      path.removeAttribute("fill-rule");
    }
    if (originalClipRule) {
      path.setAttribute("clip-rule", originalClipRule);
      path.removeAttribute("data-original-clip-rule");
    }
  });
}

function applyRandomSpotlights(root: ParentNode) {
  const paths = Array.from(root.querySelectorAll<SVGPathElement>("g.hm-hex-grid > path"));
  if (paths.length === 0) return;

  clearSpotlights(root);

  const count = SPOTLIGHT_COUNT;
  const selected = pickRandom(paths, Math.min(count, paths.length));

  selected.forEach((path, index) => {
    const originalD = path.getAttribute("d") ?? "";
    const solidD = toSolidHexPath(originalD);
    if (!solidD) return;

    path.setAttribute("data-original-d", originalD);
    path.setAttribute("data-original-fill-rule", path.getAttribute("fill-rule") ?? "");
    path.setAttribute("data-original-clip-rule", path.getAttribute("clip-rule") ?? "");
    path.setAttribute("d", solidD);
    path.setAttribute("fill-rule", "nonzero");
    path.removeAttribute("clip-rule");
    path.setAttribute("data-spotlight", "true");
    path.classList.add(SPOTLIGHT_CLASSES[index % SPOTLIGHT_CLASSES.length]);
  });
}

export default function HexWaveBackground() {
  const bgRef = useRef<HTMLDivElement>(null);
  const [svgMarkup, setSvgMarkup] = useState("");

  useEffect(() => {
    let cancelled = false;

    fetch("/images/hm-first-section.svg")
      .then((res) => res.text())
      .then((text) => {
        if (cancelled) return;

        const cleaned = text
          .replace(/<style[\s\S]*?<\/style>/i, "")
          .replace(/<g opacity="0\.6">/g, '<g class="hm-hex-grid" opacity="0.64">');

        setSvgMarkup(cleaned);
      })
      .catch(() => {
        if (!cancelled) setSvgMarkup("");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!svgMarkup || !bgRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = bgRef.current;
    const start = window.setTimeout(() => applyRandomSpotlights(root), 50);

    const intervalId = window.setInterval(() => {
      applyRandomSpotlights(root);
    }, RESHUFFLE_MS);

    return () => {
      window.clearTimeout(start);
      window.clearInterval(intervalId);
      clearSpotlights(root);
    };
  }, [svgMarkup]);

  if (!svgMarkup) return null;

  return (
    <div
      ref={bgRef}
      className="hm-first-section-bg hm-hex-bg"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: svgMarkup }}
    />
  );
}
