import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const collections = [
  {
    name: "Lume",
    description: "Fragrâncias quentes e resinosas que trazem aconchego.",
    fullDescription:
      "A coleção Lume celebra o calor, a intimidade e o aconchego. Com notas quentes e resinosas, cada fragrância dessa coleção é como um abraço perfumado.",
    fragrances: [
      {
        name: "[Fragrância 1]",
        notes: "Topo: [Nota], Coração: [Nota], Fundo: [Nota]",
      },
      {
        name: "[Fragrância 2]",
        notes: "Topo: [Nota], Coração: [Nota], Fundo: [Nota]",
      },
      {
        name: "[Fragrância 3]",
        notes: "Topo: [Nota], Coração: [Nota], Fundo: [Nota]",
      },
      {
        name: "[Fragrância 4]",
        notes: "Topo: [Nota], Coração: [Nota], Fundo: [Nota]",
      },
    ],
    color: "from-orange-100 to-orange-50",
    icon: "🔥",
  },
  {
    name: "Bruma",
    description: "Aromas frescos e limpos que refrescam o ambiente.",
    fullDescription:
      "Bruma traz a sensação de frescor e leveza. Com notas limpas e arejadas, essas fragrâncias são perfeitas para quem busca respirar profundamente.",
    fragrances: [
      {
        name: "[Fragrância 1]",
        notes: "Topo: [Nota], Coração: [Nota], Fundo: [Nota]",
      },
      {
        name: "[Fragrância 2]",
        notes: "Topo: [Nota], Coração: [Nota], Fundo: [Nota]",
      },
      {
        name: "[Fragrância 3]",
        notes: "Topo: [Nota], Coração: [Nota], Fundo: [Nota]",
      },
      {
        name: "[Fragrância 4]",
        notes: "Topo: [Nota], Coração: [Nota], Fundo: [Nota]",
      },
    ],
    color: "from-blue-100 to-blue-50",
    icon: "💨",
  },
  {
    name: "Jardim",
    description: "Notas florais delicadas e elegantes.",
    fullDescription:
      "Jardim é uma celebração da beleza floral. Com notas delicadas e elegantes, cada fragrância dessa coleção é como um jardim em flor.",
    fragrances: [
      {
        name: "[Fragrância 1]",
        notes: "Topo: [Nota], Coração: [Nota], Fundo: [Nota]",
      },
      {
        name: "[Fragrância 2]",
        notes: "Topo: [Nota], Coração: [Nota], Fundo: [Nota]",
      },
      {
        name: "[Fragrância 3]",
        notes: "Topo: [Nota], Coração: [Nota], Fundo: [Nota]",
      },
      {
        name: "[Fragrância 4]",
        notes: "Topo: [Nota], Coração: [Nota], Fundo: [Nota]",
      },
    ],
    color: "from-green-100 to-green-50",
    icon: "🌸",
  },
  {
    name: "Orvalho",
    description: "Cítricos e ervas que energizam e revigoram.",
    fullDescription:
      "Orvalho traz energia e vitalidade. Com notas cítricas e herbáceas, essas fragrâncias são perfeitas para começar o dia com disposição.",
    fragrances: [
      {
        name: "[Fragrância 1]",
        notes: "Topo: [Nota], Coração: [Nota], Fundo: [Nota]",
      },
      {
        name: "[Fragrância 2]",
        notes: "Topo: [Nota], Coração: [Nota], Fundo: [Nota]",
      },
      {
        name: "[Fragrância 3]",
        notes: "Topo: [Nota], Coração: [Nota], Fundo: [Nota]",
      },
      {
        name: "[Fragrância 4]",
        notes: "Topo: [Nota], Coração: [Nota], Fundo: [Nota]",
      },
    ],
    color: "from-yellow-100 to-yellow-50",
    icon: "🍋",
  },
];

export default function Collections() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="w-full py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 font-serif">
                Nossas Coleções
              </h1>
              <p className="text-xl text-muted-foreground">
                Cada coleção é uma jornada sensorial única, cuidadosamente
                desenvolvida para oferecer uma experiência memorável.
              </p>
            </div>
          </div>
        </section>

        {/* Coleções */}
        <section className="w-full py-16 md:py-24">
          <div className="container">
            <div className="space-y-20">
              {collections.map((collection, index) => (
                <div
                  key={collection.name}
                  className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? "md:grid-cols-2 md:auto-cols-max" : ""
                  }`}
                >
                  {/* Conteúdo */}
                  <div className={index % 2 === 1 ? "md:order-2" : ""}>
                    <div className="flex items-center gap-4 mb-6">
                      <span className="text-5xl">{collection.icon}</span>
                      <h2 className="text-4xl font-bold text-foreground font-serif">
                        {collection.name}
                      </h2>
                    </div>

                    <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                      {collection.fullDescription}
                    </p>

                    <div className="mb-8">
                      <h3 className="text-xl font-semibold text-foreground mb-4">
                        Fragrâncias da Coleção:
                      </h3>
                      <div className="space-y-3">
                        {collection.fragrances.map((frag, idx) => (
                          <div key={idx} className="border-l-4 border-primary pl-4">
                            <p className="font-medium text-foreground">
                              {frag.name}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {frag.notes}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Imagem */}
                  <div
                    className={`h-96 rounded-lg overflow-hidden ${
                      index % 2 === 1 ? "md:order-1" : ""
                    }`}
                  >
                    <div
                      className={`w-full h-full bg-gradient-to-br ${collection.color} flex items-center justify-center`}
                    >
                      <span className="text-9xl opacity-50">
                        {collection.icon}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

