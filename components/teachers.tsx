import Image from "next/image";

const WHATSAPP_LINK =
  "https://wa.me/5586981649233?text=Ol%C3%A1%2C%20sou%20gestor(a)%20e%20gostaria%20de%20saber%20mais%20sobre%20a%20sele%C3%A7%C3%A3o%20de%20professores%20e%20diretores%20para%20a%20Rede%20Municipal.";

export default function TeachersSection() {
  return (
    <section className="bg-[hsl(270_60%_45%)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[hsl(270_60%_42%)] p-8 shadow-lg md:p-12">
          <div className="flex flex-col gap-10 md:grid md:grid-cols-2 md:items-center">
            {/* TEXTO */}
            <div className="order-1 text-center md:order-none md:text-left">
              <h3 className="font-heading text-2xl font-bold text-white sm:text-3xl">
                Precisando de professores e diretores qualificados?
              </h3>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base md:mx-0 mx-auto">
                Nós encontramos os melhores profissionais para atuar na sua Rede
                Municipal, com processos seletivos organizados, transparentes e
                alinhados às diretrizes educacionais.
              </p>
            </div>

            {/* IMAGEM / LOGO */}
            <div className="order-2 flex justify-center md:order-none md:justify-end">
              <div className="relative rounded-2xl bg-white p-6 shadow-xl">
                <div className="absolute -inset-3 rounded-3xl bg-white/10" />
                <Image
                  src="/logo_1.png" // ajuste o nome se necessário
                  alt="Instituto de Educação Atual"
                  width={260}
                  height={260}
                  className="relative h-auto w-48 sm:w-56 md:w-64 rounded-xl object-contain"
                />
              </div>
            </div>

            {/* CTA */}
            <div className="order-3 flex justify-center md:order-none md:justify-start md:col-span-1">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 font-heading text-sm font-bold text-white transition-all hover:bg-red-700 hover:shadow-lg hover:-translate-y-0.5"
              >
                FALE CONOSCO
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
