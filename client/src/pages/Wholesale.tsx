import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { useState } from "react";

export default function Wholesale() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    cnpj: "",
    email: "",
    whatsapp: "",
    city: "",
    state: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Formulário B2B enviado:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({
        name: "",
        company: "",
        cnpj: "",
        email: "",
        whatsapp: "",
        city: "",
        state: "",
      });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="w-full py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 font-serif">
                Atacado & Revenda
              </h1>
              <p className="text-xl text-muted-foreground">
                Parceria B2B com condições especiais para revendedores e
                distribuidores.
              </p>
            </div>
          </div>
        </section>

        {/* Informações */}
        <section className="w-full py-16 md:py-24">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <Card className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  MOQ (Quantidade Mínima)
                </h3>
                <p className="text-muted-foreground">
                  [Quantidade mínima de pedido para programas de atacado e
                  revenda]
                </p>
              </Card>

              <Card className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Prazos de Entrega
                </h3>
                <p className="text-muted-foreground">
                  [Informações sobre prazos de entrega para pedidos B2B]
                </p>
              </Card>

              <Card className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Descontos Especiais
                </h3>
                <p className="text-muted-foreground">
                  [Informações sobre descontos progressivos para grandes
                  volumes]
                </p>
              </Card>
            </div>

            {/* Benefícios */}
            <div className="max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold text-foreground mb-8 font-serif">
                Por que Revender Luminna?
              </h2>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <span className="text-2xl">✓</span>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Produtos de Alta Qualidade
                    </h3>
                    <p className="text-muted-foreground">
                      Velas, difusores e sabonetes artesanais feitos com
                      materiais premium.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="text-2xl">✓</span>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Suporte Completo
                    </h3>
                    <p className="text-muted-foreground">
                      Assistência dedicada para revendedores e distribuidores.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="text-2xl">✓</span>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Margens Competitivas
                    </h3>
                    <p className="text-muted-foreground">
                      Descontos progressivos para grandes volumes de pedidos.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="text-2xl">✓</span>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Identidade Visual Forte
                    </h3>
                    <p className="text-muted-foreground">
                      Marca reconhecida com design premium e posicionamento
                      diferenciado.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="text-2xl">✓</span>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Materiais de Marketing
                    </h3>
                    <p className="text-muted-foreground">
                      Acesso a materiais promocionais e de marketing para
                      revendedores.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Formulário */}
            <div className="max-w-2xl mx-auto">
              <Card className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Solicite Informações B2B
                </h2>

                {submitted ? (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                    <p className="text-green-800 font-medium">
                      ✓ Solicitação enviada com sucesso! Entraremos em contato
                      em breve.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Nome */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Nome Completo
                      </label>
                      <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Seu nome"
                        required
                      />
                    </div>

                    {/* Empresa */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Empresa
                      </label>
                      <Input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Nome da empresa"
                        required
                      />
                    </div>

                    {/* CNPJ */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        CNPJ
                      </label>
                      <Input
                        type="text"
                        name="cnpj"
                        value={formData.cnpj}
                        onChange={handleChange}
                        placeholder="00.000.000/0000-00"
                        required
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        E-mail
                      </label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="seu@email.com"
                        required
                      />
                    </div>

                    {/* WhatsApp */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        WhatsApp
                      </label>
                      <Input
                        type="tel"
                        name="whatsapp"
                        value={formData.whatsapp}
                        onChange={handleChange}
                        placeholder="(11) 99999-9999"
                        required
                      />
                    </div>

                    {/* Cidade */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Cidade
                      </label>
                      <Input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="Sua cidade"
                        required
                      />
                    </div>

                    {/* Estado */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Estado (UF)
                      </label>
                      <Input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        placeholder="SP"
                        maxLength={2}
                        required
                      />
                    </div>

                    {/* Checkbox LGPD */}
                    <div className="flex items-start gap-2">
                      <input
                        type="checkbox"
                        id="privacy"
                        required
                        className="mt-1"
                      />
                      <label
                        htmlFor="privacy"
                        className="text-sm text-muted-foreground"
                      >
                        Concordo com a{" "}
                        <a
                          href="/privacidade"
                          className="text-primary hover:underline"
                        >
                          Política de Privacidade
                        </a>{" "}
                        e autorizo o processamento de meus dados pessoais.
                      </label>
                    </div>

                    {/* Botão */}
                    <Button type="submit" className="w-full">
                      Enviar Solicitação
                    </Button>
                  </form>
                )}
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

