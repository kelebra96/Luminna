import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";

interface ProductCardProps {
  id: string;
  name: string;
  collection: string;
  image: string;
  price?: string;
  topNote: string;
  heartNote: string;
  baseNote: string;
}

export default function ProductCard({
  id,
  name,
  collection,
  image,
  price,
  topNote,
  heartNote,
  baseNote,
}: ProductCardProps) {
  const collectionColors: Record<string, string> = {
    Lume: "bg-orange-100 text-orange-800",
    Bruma: "bg-blue-100 text-blue-800",
    Jardim: "bg-green-100 text-green-800",
    Orvalho: "bg-yellow-100 text-yellow-800",
  };

  const badgeClass = collectionColors[collection] || "bg-gray-100 text-gray-800";

  return (
    <div className="group flex flex-col rounded-lg border border-border bg-card overflow-hidden hover:shadow-lg transition-shadow">
      {/* Imagem */}
      <div className="relative h-48 w-full overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Conteúdo */}
      <div className="flex flex-col gap-3 p-4">
        {/* Coleção */}
        <Badge className={badgeClass}>{collection}</Badge>

        {/* Nome */}
        <h3 className="font-semibold text-foreground line-clamp-2">{name}</h3>

        {/* Pirâmide Olfativa */}
        <div className="text-xs text-muted-foreground space-y-1">
          <div>
            <span className="font-medium">Topo:</span> {topNote}
          </div>
          <div>
            <span className="font-medium">Coração:</span> {heartNote}
          </div>
          <div>
            <span className="font-medium">Fundo:</span> {baseNote}
          </div>
        </div>

        {/* Preço */}
        {price && (
          <div className="text-lg font-semibold text-primary">{price}</div>
        )}

        {/* CTA */}
        <Link href={`/produtos/${id}`}>
          <Button className="w-full mt-auto" variant="default">
            Ver Detalhes
          </Button>
        </Link>
      </div>
    </div>
  );
}

