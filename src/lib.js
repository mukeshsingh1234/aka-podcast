import { EPISODES } from "./data.js";

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const cx = (...c) => c.filter(Boolean).join(" ");
export const pad = (n) => String(n).padStart(2, "0");
export const yt = (id, q = "hqdefault") => `https://i.ytimg.com/vi/${id}/${q}.jpg`;
export const watchUrl = (id) => `https://www.youtube.com/watch?v=${id}`;
export const embedUrl = (id) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
export const LOGO = `${import.meta.env.BASE_URL}logo.jpg`;

export const initials = (n) =>
  n.replace(/\(.*?\)/g, "").replace(/&/g, " ").trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

const toMin = (d) => {
  const p = d.split(":").map(Number);
  return p.length === 3 ? p[0] * 60 + p[1] : p[0];
};
export const TOTAL_MIN = EPISODES.reduce((a, e) => a + toMin(e.duration), 0);

const mq = (q) => typeof window !== "undefined" && window.matchMedia(q).matches;
export const REDUCED = mq("(prefers-reduced-motion: reduce)");
export const FINE_POINTER = mq("(hover: hover) and (pointer: fine)");

/** Swap a failed maxres thumbnail for the always-available hqdefault one. */
export const imgFallback = (id) => (e) => {
  const fb = yt(id);
  if (e.currentTarget.src !== fb) e.currentTarget.src = fb;
};
