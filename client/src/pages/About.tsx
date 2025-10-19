import { Card } from "@/components/ui/card";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function About() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="w-full py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 font-serif">
                Sobre Luminna
              </h1>
              <p className="text-xl text-muted-foreground">
                Uma jornada de luz, aroma e aconchego.
              </p>
            </div>
          </div>
        </section>

        {/* Manifesto */}
        <section className="w-full py-16 md:py-24">
          <div className="container max-w-3xl">
            <h2 className="text-3xl font-bold text-foreground mb-8 font-serif">
              Nosso Manifesto
            </h2>

            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Luminna nasceu da convicção de que cada espaço merece ser
                iluminado e perfumado com intenção. Acreditamos que a luz e o
                aroma têm o poder de transformar momentos ordinários em
                experiências extraordinárias. Cada vela, difusor e sabonete que
                criamos é um convite para desacelerar, respirar e se reconectar
                com o que importa.
              </p>

              <p>
                Nossa produção é consciente e respeitosa. Utilizamos cera
                vegetal de alta qualidade, pavio de algodão sustentável e
                essências naturais cuidadosamente selecionadas. Não fazemos
                promessas vazias nem alegações terapêuticas infundadas. O que
                oferecemos é autenticidade, qualidade e a beleza de um produto
                feito com as próprias mãos.
              </p>

              <p>
                Cada fragrância é uma história. Desde as notas quentes e
                resinosas de Lume até os cítricos energizantes de Orvalho, cada
                coleção foi desenvolvida para oferecer uma jornada sensorial
                completa. Porque acreditamos que o aroma não é apenas um
                sentido—é uma memória, uma emoção, uma experiência.
              </p>
            </div>
          </div>
        </section>

        {/* Processo Artesanal */}
        <section className="w-full py-16 md:py-24 bg-secondary/10">
          <div className="container max-w-3xl">
            <h2 className="text-3xl font-bold text-foreground mb-8 font-serif">
              Processo Artesanal
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Materiais Naturais
                </h3>
                <p className="text-muted-foreground">
                  Utilizamos cera vegetal de alta qualidade, pavio de algodão
                  e essências naturais selecionadas com cuidado.
                </p>
              </Card>

              <Card className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Produção Consciente
                </h3>
                <p className="text-muted-foreground">
                  Cada etapa da produção é realizada com respeito ao meio
                  ambiente e às pessoas envolvidas.
                </p>
              </Card>

              <Card className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Qualidade Garantida
                </h3>
                <p className="text-muted-foreground">
                  Testamos cada lote para garantir que você receba produtos de
                  excelente qualidade.
                </p>
              </Card>

              <Card className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Autoria
                </h3>
                <p className="text-muted-foreground">
                  Cada fragrância é uma criação original, desenvolvida com
                  paixão e dedicação.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Valores */}
        <section className="w-full py-16 md:py-24">
          <div className="container max-w-3xl">
            <h2 className="text-3xl font-bold text-foreground mb-8 font-serif">
              Nossos Valores
            </h2>

            <div className="space-y-6">
              <div className="border-l-4 border-primary pl-6">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Autenticidade
                </h3>
                <p className="text-muted-foreground">
                  Somos genuínos em tudo o que fazemos. Sem pretensões, apenas
                  produtos feitos com cuidado e honestidade.
                </p>
              </div>

              <div className="border-l-4 border-primary pl-6">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Sustentabilidade
                </h3>
                <p className="text-muted-foreground">
                  Respeitamos o meio ambiente em cada decisão, desde a escolha
                  de materiais até o empacotamento.
                </p>
              </div>

              <div className="border-l-4 border-primary pl-6">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Qualidade
                </h3>
                <p className="text-muted-foreground">
                  Não fazemos compromissos com a qualidade. Cada produto é uma
                  obra de arte.
                </p>
              </div>

              <div className="border-l-4 border-primary pl-6">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Conexão
                </h3>
                <p className="text-muted-foreground">
                  Queremos criar conexões significativas com nossos clientes,
                  uma fragrância de cada vez.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

