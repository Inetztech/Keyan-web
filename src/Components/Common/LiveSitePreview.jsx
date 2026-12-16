import { useEffect, useRef, useState } from 'react';

/**
 * Renders a live, desktop-scaled (1280px virtual width) iframe preview of an external URL
 * inside a responsive container without horizontal overflow.
 */
export default function LiveSitePreview({
  url,
  title,
  aspectClass = 'aspect-[16/9]',
  className = '',
}) {
  const containerRef = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      setSize({
        width: el.clientWidth,
        height: el.clientHeight,
      });
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const virtualWidth = 1280;
  const scale = size.width > 0 ? size.width / virtualWidth : 0.45;
  const virtualHeight = size.height > 0 && scale > 0 ? size.height / scale : 720;

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${aspectClass} overflow-hidden bg-slate-100 ${className}`}
    >
      {!loaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50 text-slate-400 gap-2 z-10 pointer-events-none">
          <span className="w-5 h-5 border-2 border-blue-500/30 border-t-blue-600 rounded-full animate-spin" />
          <span className="text-[11px] font-medium">Loading live website preview...</span>
        </div>
      )}
      <iframe
        src={url}
        title={title}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        style={{
          width: `${virtualWidth}px`,
          height: `${virtualHeight}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
        className="border-0 bg-white block"
      />
    </div>
  );
}
