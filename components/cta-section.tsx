const WHATSAPP_LINK =
  "https://wa.me/5586981649233?text=Ol%C3%A1%2C%20gostaria%20de%20me%20inscrever%20no%20Processo%20Seletivo%20do%20Instituto%20de%20Educa%C3%A7%C3%A3o%20Atual.";

export default function CtaSection() {
  return (
    <section className="relative">
      {/* Wave Top */}
      <div className="relative -mb-1">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0L48 8C96 16 192 32 288 44C384 56 480 64 576 60C672 56 768 40 864 32C960 24 1056 24 1152 32C1248 40 1344 56 1392 64L1440 72V80H1392C1344 80 1248 80 1152 80C1056 80 960 80 864 80C768 80 672 80 576 80C480 80 384 80 288 80C192 80 96 80 48 80H0V0Z"
            fill="hsl(270 60% 30%)"
          />
        </svg>
      </div>

      <div
        className="py-16 sm:py-20 md:py-28"
        style={{
          background:
            "linear-gradient(135deg, hsl(270 60% 30%) 0%, hsl(270 60% 35%) 40%, hsl(275 55% 40%) 100%)",
        }}
      >
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-primary-foreground sm:text-3xl md:text-4xl lg:text-5xl text-balance">
            {"Garanta sua inscrição no"}{" "}
            <span className="text-gold">Processo Seletivo</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-sans text-sm leading-relaxed text-primary-foreground/80 sm:mt-6 sm:text-base md:text-lg">
            {
              "As vagas sao limitadas. Nao perca a oportunidade de participar do proximo processo seletivo do Instituto de Educacao Atual."
            }
          </p>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent px-10 py-4 font-heading text-base font-bold text-accent-foreground shadow-lg transition-all hover:brightness-110 hover:shadow-xl hover:-translate-y-0.5 md:text-lg"
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            FALAR NO WHATSAPP AGORA
          </a>
        </div>
      </div>
    </section>
  );
}
