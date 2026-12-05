import { createContext, useCallback, useContext, useEffect, useState } from "react";

const PlayerCtx = createContext(() => {});
export const usePlayer = () => useContext(PlayerCtx);

/* Clicking any episode or short opens this YouTube player popup */
export function PlayerProvider({ children }) {
  const [video, setVideo] = useState(null); // { id, title, vertical }

  const play = useCallback((v) => setVideo(v), []);
  const close = () => setVideo(null);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", !!video);
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [video]);

  return (
    <PlayerCtx.Provider value={play}>
      {children}
      <div className={`modal ${video ? "open" : ""}`} onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="modal-box">
          <button className="modal-close" onClick={close} aria-label="Close">×</button>
          <div className={`modal-video ${video?.vertical ? "vertical" : ""}`}>
            {video && (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>
          {video && <p className="modal-title">{video.title}</p>}
        </div>
      </div>
    </PlayerCtx.Provider>
  );
}
