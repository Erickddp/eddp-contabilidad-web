import type { SeccionLegal } from "@/content/legal";

/** `html` viene de src/content/legal.ts (texto propio del sitio). */
export function Legal({ secciones }: { secciones: SeccionLegal[] }) {
  return (
    <div className="contenedor pb-24">
      <div className="max-w-[72ch] space-y-10">
        {secciones.map((s) => (
          <section key={s.titulo}>
            <h2 className="font-display text-xl font-semibold md:text-2xl">{s.titulo}</h2>
            <div
              className="mt-3 text-blanco/80 [&_a]:underline [&_a]:decoration-cielo [&_a]:underline-offset-4 [&_li]:mt-2 [&_p+p]:mt-3 [&_strong]:text-blanco [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5"
              dangerouslySetInnerHTML={{ __html: s.html }}
            />
          </section>
        ))}
      </div>
    </div>
  );
}
