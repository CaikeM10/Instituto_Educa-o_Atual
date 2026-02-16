import Image from "next/image";

const cities = [
  { name: "Em Juazeiro com o Prefeito Wilson", image: "/imagem1.webp" },
  { name: "Quiterianópolis", image: "/imagem3.webp" },
  { name: "Novo oriente do Piauí", image: "/imagem4.webp" },
  { name: "Piauí", image: "/imagem2.webp" },
];

export default function CitiesSection() {
  return (
    <section id="cidades" className="bg-background py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          {/* BADGE COM CAIXINHA */}
          <span className="mb-3 inline-block rounded-full bg-red-600/10 px-4 py-1 text-sm font-semibold uppercase tracking-widest text-red-600">
            Abrangência Nacional
          </span>

          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl md:text-4xl text-balance">
            Cidades em que Atuamos
          </h2>

          <p className="mt-4 font-sans text-sm leading-relaxed text-muted-foreground sm:text-base">
            Nossos processos seletivos já alcançaram diversas cidades, levando
            educação de qualidade por todo o país.
          </p>
        </div>

        {/* Cities Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {cities.map((city) => (
            <div
              key={city.name}
              className="group overflow-hidden rounded-xl shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={city.image}
                  alt={`Cidade de ${city.name}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                {/* Texto */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-heading text-lg font-semibold text-white">
                    {city.name}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
