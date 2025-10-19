import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function Privacy() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="w-full py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 font-serif">
                Política de Privacidade
              </h1>
              <p className="text-xl text-muted-foreground">
                Última atualização: [Data]
              </p>
            </div>
          </div>
        </section>

        {/* Conteúdo */}
        <section className="w-full py-16 md:py-24">
          <div className="container max-w-3xl prose prose-sm dark:prose-invert">
            <div className="space-y-8 text-muted-foreground">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  1. Introdução
                </h2>
                <p>
                  A Luminna ("nós", "nosso" ou "empresa") respeita a privacidade
                  de nossos usuários ("usuário" ou "você"). Esta Política de
                  Privacidade explica como coletamos, usamos, divulgamos e
                  salvaguardamos suas informações quando você visita nosso site
                  e usa nossos serviços.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  2. Informações que Coletamos
                </h2>
                <p>Coletamos informações de várias maneiras, incluindo:</p>
                <ul className="list-disc list-inside space-y-2 mt-4">
                  <li>
                    <strong>Informações Fornecidas Diretamente:</strong> Quando
                    você preenche formulários, faz pedidos ou entra em contato
                    conosco.
                  </li>
                  <li>
                    <strong>Informações Coletadas Automaticamente:</strong>
                    Dados sobre seu dispositivo, navegação e interações com
                    nosso site.
                  </li>
                  <li>
                    <strong>Informações de Terceiros:</strong> Dados de
                    provedores de pagamento e serviços de entrega.
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  3. Como Usamos Suas Informações
                </h2>
                <p>Usamos as informações coletadas para:</p>
                <ul className="list-disc list-inside space-y-2 mt-4">
                  <li>Processar e entregar seus pedidos</li>
                  <li>Enviar comunicações relacionadas ao pedido</li>
                  <li>Responder a suas perguntas e solicitações</li>
                  <li>Melhorar nosso site e serviços</li>
                  <li>Enviar atualizações e promoções (com seu consentimento)</li>
                  <li>Cumprir com obrigações legais</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  4. Base Legal para Processamento
                </h2>
                <p>
                  De acordo com a Lei Geral de Proteção de Dados (LGPD),
                  processamos seus dados com base em:
                </p>
                <ul className="list-disc list-inside space-y-2 mt-4">
                  <li>
                    <strong>Consentimento:</strong> Quando você nos autoriza
                    explicitamente
                  </li>
                  <li>
                    <strong>Execução de Contrato:</strong> Para processar seus
                    pedidos
                  </li>
                  <li>
                    <strong>Obrigação Legal:</strong> Quando exigido por lei
                  </li>
                  <li>
                    <strong>Interesse Legítimo:</strong> Para melhorar nossos
                    serviços
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  5. Compartilhamento de Dados
                </h2>
                <p>
                  Não vendemos, alugamos ou compartilhamos suas informações
                  pessoais com terceiros, exceto quando necessário para:
                </p>
                <ul className="list-disc list-inside space-y-2 mt-4">
                  <li>Processar pagamentos</li>
                  <li>Entregar seus pedidos</li>
                  <li>Cumprir com obrigações legais</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  6. Retenção de Dados
                </h2>
                <p>
                  Retemos suas informações pessoais pelo tempo necessário para
                  fornecer nossos serviços e cumprir com obrigações legais.
                  Você pode solicitar a exclusão de seus dados a qualquer
                  momento.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  7. Seus Direitos
                </h2>
                <p>
                  De acordo com a LGPD, você tem direito a:
                </p>
                <ul className="list-disc list-inside space-y-2 mt-4">
                  <li>Acessar seus dados pessoais</li>
                  <li>Corrigir dados imprecisos</li>
                  <li>Solicitar a exclusão de seus dados</li>
                  <li>Revogar seu consentimento</li>
                  <li>Receber seus dados em formato portável</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  8. Segurança de Dados
                </h2>
                <p>
                  Implementamos medidas de segurança técnicas e organizacionais
                  para proteger suas informações contra acesso não autorizado,
                  alteração ou destruição.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  9. Cookies
                </h2>
                <p>
                  Nosso site pode usar cookies para melhorar sua experiência.
                  Você pode controlar as configurações de cookies em seu
                  navegador.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  10. Contato
                </h2>
                <p>
                  Se você tiver dúvidas sobre esta Política de Privacidade ou
                  sobre como tratamos seus dados, entre em contato conosco:
                </p>
                <div className="mt-4 space-y-2">
                  <p>
                    <strong>E-mail:</strong>{" "}
                    <a href="mailto:[E-mail_DPO]" className="text-primary">
                      [E-mail_DPO]
                    </a>
                  </p>
                  <p>
                    <strong>Endereço:</strong> [Endereço]
                  </p>
                </div>
              </div>

              <div className="border-t border-border pt-8 mt-8">
                <p className="text-sm">
                  Esta Política de Privacidade está em conformidade com a Lei
                  Geral de Proteção de Dados (LGPD) - Lei nº 13.709/2018.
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

