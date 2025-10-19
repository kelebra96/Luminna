import { Alert, AlertDescription } from "@/components/ui/alert";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { AlertTriangle } from "lucide-react";

export default function SafetyGuide() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="w-full py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 font-serif">
                Cuidados & Segurança
              </h1>
              <p className="text-xl text-muted-foreground">
                Instruções importantes para o uso seguro de nossos produtos.
              </p>
            </div>
          </div>
        </section>

        {/* Conteúdo */}
        <section className="w-full py-16 md:py-24">
          <div className="container max-w-3xl">
            {/* Aviso Importante */}
            <Alert className="mb-12 border-destructive bg-destructive/10">
              <AlertTriangle className="h-4 w-4 text-destructive" />
              <AlertDescription className="text-destructive">
                <strong>Aviso Importante:</strong> Nossos produtos são apenas
                para uso aromático e cosmético. Não fazemos alegações
                terapêuticas ou medicinais. Consulte um profissional de saúde
                para questões de saúde.
              </AlertDescription>
            </Alert>

            {/* Velas */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-6 font-serif">
                Instruções para Velas
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Primeira Queima (Muito Importante!)
                  </h3>
                  <p className="text-muted-foreground mb-3">
                    Na primeira vez que acender a vela, deixe-a queimar por 2 a
                    3 horas. Isso permite que a cera derreta completamente de
                    ponta a ponta, evitando que a vela queime apenas no centro
                    nas próximas vezes.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Aparar o Pavio
                  </h3>
                  <p className="text-muted-foreground mb-3">
                    Antes de cada uso, aparar o pavio para aproximadamente 5 mm
                    de comprimento. Isso reduz fumaça e garante uma queima mais
                    limpa e uniforme.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Tempo de Queima
                  </h3>
                  <p className="text-muted-foreground mb-3">
                    Não deixe a vela queimar por mais de 4 horas consecutivas.
                    Deixe esfriar por pelo menos 2 horas antes de acender
                    novamente.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Segurança
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Nunca deixe a vela acesa sem supervisão</li>
                    <li>Mantenha longe de correntes de ar</li>
                    <li>Coloque em superfície plana e estável</li>
                    <li>Mantenha longe de materiais inflamáveis</li>
                    <li>Mantenha fora do alcance de crianças e animais</li>
                    <li>
                      Não toque na cera derretida ou no pavio durante a queima
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Difusores */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-6 font-serif">
                Instruções para Difusores
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Como Usar
                  </h3>
                  <p className="text-muted-foreground mb-3">
                    Coloque o difusor em um local bem ventilado, longe de
                    correntes de ar diretas. Não coloque perto de eletrônicos
                    ou em superfícies que possam ser danificadas pela umidade.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Manutenção
                  </h3>
                  <p className="text-muted-foreground mb-3">
                    Limpe regularmente o difusor com um pano macio e seco. Se
                    notar acúmulo de resíduos, limpe com água destilada.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Segurança
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Não ingira o líquido do difusor</li>
                    <li>Mantenha fora do alcance de crianças e animais</li>
                    <li>
                      Não coloque em superfícies que possam ser danificadas
                      pela umidade
                    </li>
                    <li>Desligue quando não estiver em uso</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Sabonetes */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-6 font-serif">
                Instruções para Sabonetes
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Como Usar
                  </h3>
                  <p className="text-muted-foreground mb-3">
                    Use como um sabonete comum. Lave as mãos ou o corpo com
                    água morna e seque bem.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Armazenamento
                  </h3>
                  <p className="text-muted-foreground mb-3">
                    Guarde em local seco e fresco. Use um suporte para sabonete
                    que permita que a água escorra completamente.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Segurança
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Não ingira</li>
                    <li>Mantenha fora do alcance de crianças pequenas</li>
                    <li>
                      Se irritação ocorrer, descontinue o uso e procure um
                      médico
                    </li>
                    <li>Teste em pequena área primeiro se tiver pele sensível</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Essências */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-6 font-serif">
                Instruções para Essências
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Como Usar
                  </h3>
                  <p className="text-muted-foreground mb-3">
                    Adicione algumas gotas em um difusor, umidificador ou
                    queimador de essência. Não aplique diretamente na pele sem
                    diluição.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Armazenamento
                  </h3>
                  <p className="text-muted-foreground mb-3">
                    Guarde em frasco escuro, longe da luz solar direta e de
                    temperaturas altas.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Segurança
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Não ingira</li>
                    <li>Não aplique diretamente na pele sem diluição</li>
                    <li>Mantenha fora do alcance de crianças e animais</li>
                    <li>
                      Se ingerido acidentalmente, procure atendimento médico
                    </li>
                    <li>Evite contato com os olhos</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6 font-serif">
                Perguntas Frequentes
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Os produtos são seguros para grávidas?
                  </h3>
                  <p className="text-muted-foreground">
                    Recomendamos consultar um profissional de saúde antes de
                    usar qualquer produto aromático durante a gravidez.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Os produtos são veganos?
                  </h3>
                  <p className="text-muted-foreground">
                    [Informação sobre se os produtos são veganos]
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Qual é o tempo de vida útil dos produtos?
                  </h3>
                  <p className="text-muted-foreground">
                    [Informação sobre durabilidade dos produtos]
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Os produtos contêm ingredientes naturais?
                  </h3>
                  <p className="text-muted-foreground">
                    Sim, utilizamos cera vegetal, pavio de algodão e essências
                    naturais selecionadas com cuidado.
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

