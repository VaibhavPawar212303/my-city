"use client";

export function GameFrame({ src }: { src: string }) {
  return (
    <iframe
      src={src}
      title="Code Lab"
      className="block h-[calc(100dvh-5rem)] w-full border-0"
      // Keep the address in step with what is showing, so a reload comes back to the same screen.
      onLoad={(e) => {
        const at = e.currentTarget.contentWindow?.location;
        if (at) window.history.replaceState(null, "", at.pathname.endsWith("preview3d.html") ? "/play?city=1" : `/play${at.search}`);
      }}
    />
  );
}
