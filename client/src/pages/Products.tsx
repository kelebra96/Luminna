import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import { useState } from "react";

const allProducts = [
  {
    id: "1",
    name: "Vela Âmbar Quente",
    collection: "Lume",
    type: "Vela",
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
    type: "Difusor",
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
    type: "Sabonete",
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
    type: "Essência",
    image:
      "https://images.unsplash.com/photo-1602143407151-7e36dd5f5a0e?w=500&h=500&fit=crop",
    price: "[Preço]",
    topNote: "Laranja",
    heartNote: "Hortelã",
    baseNote: "Cedro",
  },
  {
    id: "5",
    name: "Vela Resina Dourada",
    collection: "Lume",
    type: "Vela",
    image:
      "https://images.unsplash.com/photo-1602143407151-7e36dd5f5a0e?w=500&h=500&fit=crop",
    price: "[Preço]",
    topNote: "Incenso",
    heartNote: "Âmbar",
    baseNote: "Baunilha",
  },
  {
    id: "6",
    name: "Difusor Minimalista",
    collection: "Bruma",
    type: "Difusor",
    image:
      "https://images.unsplash.com/photo-1600643810694-904a7b75fca3?w=500&h=500&fit=crop",
    price: "[Preço]",
    topNote: "Eucalipto",
    heartNote: "Menta",
    baseNote: "Cedro",
  },
  {
    id: "7",
    name: "Sabonete Herbal",
    collection: "Orvalho",
    type: "Sabonete",
    image:
      "https://images.unsplash.com/photo-1600643810694-904a7b75fca3?w=500&h=500&fit=crop",
    price: "[Preço]",
    topNote: "Limão",
    heartNote: "Lavanda",
    baseNote: "Cedro",
  },
  {
    id: "8",
    name: "Essência Floral Premium",
    collection: "Jardim",
    type: "Essência",
    image:
      "https://images.unsplash.com/photo-1602143407151-7e36dd5f5a0e?w=500&h=500&fit=crop",
    price: "[Preço]",
    topNote: "Bergamota",
    heartNote: "Jasmim",
    baseNote: "Almíscar",
  },
];

export default function Products() {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedCollection, setSelectedCollection] = useState<string | null>(
    null
  );

  const types = ["Vela", "Difusor", "Sabonete", "Essência"];
  const collections = ["Lume", "Bruma", "Jardim", "Orvalho"];

  const filteredProducts = allProducts.filter((product) => {
    const typeMatch = !selectedType || product.type === selectedType;
    const collectionMatch =
      !selectedCollection || product.collection === selectedCollection;
    return typeMatch && collectionMatch;
  });

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="w-full py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 font-serif">
                Nossos Produtos
              </h1>
              <p className="text-xl text-muted-foreground">
                Explore nossa coleção completa de velas, difusores, essências e
                sabonetes artesanais.
              </p>
            </div>
          </div>
        </section>

        {/* Filtros e Produtos */}
        <section className="w-full py-16 md:py-24">
          <div className="container">
            {/* Filtros */}
            <div className="mb-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Filtro por Tipo */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">
                    Filtrar por Tipo
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant={!selectedType ? "default" : "outline"}
                      onClick={() => setSelectedType(null)}
                      size="sm"
                    >
                      Todos
                    </Button>
                    {types.map((type) => (
                      <Button
                        key={type}
                        variant={selectedType === type ? "default" : "outline"}
                        onClick={() => setSelectedType(type)}
                        size="sm"
                      >
                        {type}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Filtro por Coleção */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">
                    Filtrar por Coleção
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant={!selectedCollection ? "default" : "outline"}
                      onClick={() => setSelectedCollection(null)}
                      size="sm"
                    >
                      Todas
                    </Button>
                    {collections.map((collection) => (
                      <Button
                        key={collection}
                        variant={
                          selectedCollection === collection ? "default" : "outline"
                        }
                        onClick={() => setSelectedCollection(collection)}
                        size="sm"
                      >
                        {collection}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Grid de Produtos */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} {...product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">
                  Nenhum produto encontrado com os filtros selecionados.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

