import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function Terms() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="w-full py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 font-serif">
                Termos de Uso
              </h1>
              <p className="text-xl text-muted-foreground">
                Última atualização: [Data]
              </p>
            </div>
          </div>
        </section>

        {/* Conteúdo */}
        <section className="w-full py-16 md:py-24">
          <div className="container max-w-3xl">
            <div className="space-y-8 text-muted-foreground">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  1. Aceitação dos Termos
                </h2>
                <p>
                  Ao acessar e usar o site da Luminna, você concorda em estar
                  vinculado a estes Termos de Uso. Se você não concorda com
                  qualquer parte destes termos, não use o site.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  2. Uso do Site
                </h2>
                <p>
                  Você concorda em usar o site apenas para fins legais e de
                  maneira que não viole os direitos de terceiros ou restrinja
                  seu uso e gozo.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  3. Produtos e Preços
                </h2>
                <p>
                  Os preços e disponibilidade de produtos estão sujeitos a
                  alterações sem aviso prévio. Reservamos o direito de recusar
                  qualquer pedido.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  4. Processo de Pedido
                </h2>
                <p>
                  Ao fazer um pedido, você está fazendo uma oferta para comprar
                  nossos produtos. Aceitaremos sua oferta quando enviarmos uma
                  confirmação de pedido. Nenhuma venda é finalizada até que
                  recebamos e aceitemos seu pedido.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  5. Pagamento
                </h2>
                <p>
                  O pagamento deve ser feito no momento da compra. Aceitamos
                  [métodos de pagamento]. Você é responsável por fornecer
                  informações de pagamento precisas.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  6. Entrega
                </h2>
                <p>
                  Faremos o possível para entregar seus pedidos dentro dos
                  prazos estimados. No entanto, não garantimos datas de entrega
                  específicas. Os prazos são estimativas e não são garantidos.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  7. Trocas e Devoluções
                </h2>
                <p>
                  Se você não estiver satisfeito com seu pedido, você pode
                  solicitar uma troca ou devolução dentro de [número de dias]
                  dias após o recebimento. O produto deve estar em condições
                  originais e não utilizado.
                </p>
                <p className="mt-4">
                  Para iniciar uma troca ou devolução, entre em contato conosco
                  através de [e-mail] ou [WhatsApp].
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  8. Limitação de Responsabilidade
                </h2>
                <p>
                  Na máxima extensão permitida pela lei, Luminna não será
                  responsável por danos indiretos, incidentais, especiais ou
                  consequentes resultantes do uso ou incapacidade de usar o
                  site ou os produtos.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  9. Isenção de Garantias
                </h2>
                <p>
                  O site e os produtos são fornecidos "como estão" sem
                  garantias de qualquer tipo. Não garantimos que o site será
                  ininterrupto ou livre de erros.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  10. Propriedade Intelectual
                </h2>
                <p>
                  Todo o conteúdo do site, incluindo texto, gráficos, logos e
                  imagens, é propriedade da Luminna ou de seus fornecedores de
                  conteúdo e é protegido por leis de direitos autorais.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  11. Links Externos
                </h2>
                <p>
                  O site pode conter links para sites de terceiros. Não somos
                  responsáveis pelo conteúdo, precisão ou práticas de privacidade
                  desses sites.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  12. Modificações dos Termos
                </h2>
                <p>
                  Reservamos o direito de modificar estes Termos de Uso a
                  qualquer momento. Alterações entrarão em vigor quando
                  publicadas no site.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  13. Lei Aplicável
                </h2>
                <p>
                  Estes Termos de Uso são regidos pelas leis da República
                  Federativa do Brasil, sem considerar seus conflitos de
                  disposições legais.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  14. Contato
                </h2>
                <p>
                  Se você tiver dúvidas sobre estes Termos de Uso, entre em
                  contato conosco:
                </p>
                <div className="mt-4 space-y-2">
                  <p>
                    <strong>E-mail:</strong>{" "}
                    <a href="mailto:[E-mail]" className="text-primary">
                      [E-mail]
                    </a>
                  </p>
                  <p>
                    <strong>WhatsApp:</strong> [WhatsApp]
                  </p>
                  <p>
                    <strong>Endereço:</strong> [Endereço]
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

