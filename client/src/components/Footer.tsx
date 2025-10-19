import { Link } from "wouter";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border bg-background">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="flex flex-col gap-2">
            <img
              src="/luminna-monogram.svg"
              alt="Luminna"
              className="h-12 w-12"
            />
            <h3 className="text-lg font-semibold text-foreground">Luminna</h3>
            <p className="text-sm text-muted-foreground">
              Luz que perfuma. Velas aromáticas, difusores e sabonetes artesanais.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-2">
            <h4 className="font-semibold text-foreground">Navegação</h4>
            <Link href="/">
              <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Home
              </a>
            </Link>
            <Link href="/sobre">
              <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Sobre
              </a>
            </Link>
            <Link href="/colecoes">
              <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Coleções
              </a>
            </Link>
            <Link href="/produtos">
              <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Produtos
              </a>
            </Link>
          </div>

          {/* Contato */}
          <div className="flex flex-col gap-2">
            <h4 className="font-semibold text-foreground">Contato</h4>
            <a
              href="mailto:[E-mail]"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              [E-mail]
            </a>
            <a
              href="https://wa.me/[WhatsApp]"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              [WhatsApp]
            </a>
            <a
              href="https://instagram.com/[Instagram]"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              @[Instagram]
            </a>
          </div>

          {/* Políticas */}
          <div className="flex flex-col gap-2">
            <h4 className="font-semibold text-foreground">Políticas</h4>
            <Link href="/privacidade">
              <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Privacidade
              </a>
            </Link>
            <Link href="/termos">
              <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Termos de Uso
              </a>
            </Link>
            <Link href="/trocas">
              <a className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Trocas e Devoluções
              </a>
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          <p className="text-center text-sm text-muted-foreground">
            © {currentYear} Luminna. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

