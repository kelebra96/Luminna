import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import { Link } from "wouter";

const collections = [
  {
    name: "Lume",
    description: "Fragrâncias quentes e resinosas que trazem aconchego.",
    icon: "🔥",
  },
  {
    name: "Bruma",
    description: "Aromas frescos e limpos que refrescam o ambiente.",
    icon: "💨",
  },
  {
    name: "Jardim",
    description: "Notas florais delicadas e elegantes.",
    icon: "🌸",
  },
  {
    name: "Orvalho",
    description: "Cítricos e ervas que energizam e revigoram.",
    icon: "🍋",
  },
];

const featuredProducts = [
  {
    id: "1",
    name: "Vela Âmbar Quente",
    collection: "Lume",
    image:
      "https://images.unsplash.com/photo-1602143407151-7e36dd5f5a0e?w=500&h=500&fit=crop",
    price: "[Preço]",
    topNote: "Bergamota",
    heartNote: "Âmbar",
    baseNote: "Almíscar",
  },
  {
    id: "2",
    name: "Difusor Brisa Marinha",
    collection: "Bruma",
    image:
      "https://images.unsplash.com/photo-1600643810694-904a7b75fca3?w=500&h=500&fit=crop",
    price: "[Preço]",
    topNote: "Limão",
    heartNote: "Água Salgada",
    baseNote: "Almíscar",
  },
  {
    id: "3",
    name: "Sabonete Floral Delicado",
    collection: "Jardim",
    image:
      "https://images.unsplash.com/photo-1600643810694-904a7b75fca3?w=500&h=500&fit=crop",
    price: "[Preço]",
    topNote: "Rosa",
    heartNote: "Peônia",
    baseNote: "Almíscar",
  },
  {
    id: "4",
    name: "Essência Cítrica Energizante",
    collection: "Orvalho",
    image:
      "https://images.unsplash.com/photo-1602143407151-7e36dd5f5a0e?w=500&h=500&fit=crop",
    price: "[Preço]",
    topNote: "Laranja",
    heartNote: "Hortelã",
    baseNote: "Cedro",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full py-20 md:py-32 bg-gradient-to-b from-primary/5 to-background">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              {/* Conteúdo */}
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <img
                    src="/luminna-monogram.svg"
                    alt="Luminna"
                    className="h-16 w-16"
                  />
                  <div>
                    <h1 className="text-4xl md:text-5xl font-bold text-foreground font-serif">
                      Luminna
                    </h1>
                    <p className="text-lg text-primary font-medium">
                      luz que perfuma
                    </p>
                  </div>
                </div>

                <p className="text-lg text-muted-foreground max-w-md">
                  Velas aromáticas, difusores, essências e sabonetes artesanais
                  feitos com cuidado e paixão. Cada produto é uma experiência
                  sensorial única.
                </p>

                <div className="flex gap-4">
                  <Link href="/colecoes">
                    <Button size="lg" className="bg-primary hover:bg-primary/90">
                      Conheça as Coleções
                    </Button>
                  </Link>
                  <Link href="/produtos">
                    <Button size="lg" variant="outline">
                      Ver Produtos
                    </Button>
                  </Link>
                </div>

                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground font-medium">
                    ✨ Artesanal • Autoral • Produção Consciente
                  </p>
                </div>
              </div>

              {/* Imagem Hero */}
              <div className="hidden md:block">
                <img
                  src="https://images.unsplash.com/photo-1602143407151-7e36dd5f5a0e?w=600&h=600&fit=crop"
                  alt="Velas Luminna"
                  className="rounded-lg shadow-lg w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Coleções */}
        <section className="w-full py-16 md:py-24">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-serif">
                Nossas Coleções
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Cada coleção foi cuidadosamente desenvolvida para oferecer uma
                experiência sensorial única e memorável.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {collections.map((collection) => (
                <Link key={collection.name} href={`/colecoes`}>
                  <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <div className="text-4xl mb-4">{collection.icon}</div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {collection.name}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {collection.description}
                    </p>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Produtos em Destaque */}
        <section className="w-full py-16 md:py-24 bg-secondary/10">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-serif">
                Produtos em Destaque
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Conheça alguns de nossos produtos mais populares.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/produtos">
                <Button size="lg" variant="outline">
                  Ver Todos os Produtos
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Chamada Final */}
        <section className="w-full py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-serif">
              Pronto para Perfumar Seu Espaço?
            </h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
              Explore nossa coleção completa de velas, difusores, essências e
              sabonetes artesanais.
            </p>
            <Link href="/colecoes">
              <Button
                size="lg"
                variant="secondary"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              >
                Explorar Coleções
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

