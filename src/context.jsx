import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { embedUrl } from "./lib.js";

/* ready = intro loader finished (reveal animations wait for it) */
const ReadyCtx = createContext(false);
const VideoCtx = createContext(() => {});
const ToastCtx = createContext(() => {});

export const useReady = () => useContext(ReadyCtx);
export const useVideo = () => useContext(VideoCtx);
export const useToast = () => useContext(ToastCtx);

export function AppProviders({ ready, children }) {
  const [video, setVideo] = useState(null);
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const [showToast, setShowToast] = useState(false);
  const toastTimer = useRef();

  const openVideo = useCallback((v) => { setVideo(v); setOpen(true); }, []);
  const close = useCallback(() => setOpen(false), []);
  const toast = useCallback((m) => {
    setMsg(m);
    setShowToast(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setShowToast(false), 4500);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    let t;
    if (!open) t = setTimeout(() => setVideo(null), 400); // unload iframe after the close animation
    return () => { window.removeEventListener("keydown", onKey); clearTimeout(t); };
  }, [open, close]);

  return (
    <ReadyCtx.Provider value={ready}>
      <VideoCtx.Provider value={openVideo}>
        <ToastCtx.Provider value={toast}>
          {children}
          <div className={`modal ${open ? "open" : ""}`} role="dialog" aria-modal="true" aria-label="Video player"
            onClick={(e) => e.target === e.currentTarget && close()}>
            <div className="modal-box">
              <button className="modal-close" onClick={close} aria-label="Close">×</button>
              <div className={`modal-video ${video?.vertical ? "vertical" : ""}`}>
                {video && (
                  <iframe src={embedUrl(video.id)} title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                )}
              </div>
              {video && <p className="modal-title">{video.title}</p>}
            </div>
          </div>
          <div className={`toast ${showToast ? "show" : ""}`} role="status">{msg}</div>
        </ToastCtx.Provider>
      </VideoCtx.Provider>
    </ReadyCtx.Provider>
  );
}
