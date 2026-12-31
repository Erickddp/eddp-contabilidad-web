import type { Plantilla } from "@/content/plantillas";

/** Video vertical de la plantilla. No se descarga hasta que alguien le da reproducir. */
export function VideoPlantilla({ p }: { p: Plantilla }) {
  if (!p.video) return null;
  return (
    <video
      src={p.video.src}
      poster={p.video.poster}
      controls
      playsInline
      preload="none"
      aria-label={`Video de la plantilla ${p.nombre}`}
      className="aspect-[9/16] w-full rounded-vidrio bg-[#10244a] object-cover"
    />
  );
}
