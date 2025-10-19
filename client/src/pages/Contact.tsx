import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { useState } from "react";
import { Mail, Phone, Instagram } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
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
    // Aqui você implementaria a lógica de envio do formulário
    console.log("Formulário enviado:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", subject: "", message: "" });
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
                Entre em Contato
              </h1>
              <p className="text-xl text-muted-foreground">
                Temos prazer em ouvir de você. Envie uma mensagem ou entre em
                contato através de nossos canais.
              </p>
            </div>
          </div>
        </section>

        {/* Contato */}
        <section className="w-full py-16 md:py-24">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {/* Email */}
              <Card className="p-6 text-center">
                <Mail className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  E-mail
                </h3>
                <a
                  href="mailto:[E-mail]"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  [E-mail]
                </a>
              </Card>

              {/* WhatsApp */}
              <Card className="p-6 text-center">
                <Phone className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  WhatsApp
                </h3>
                <a
                  href="https://wa.me/[WhatsApp]"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  [WhatsApp]
                </a>
              </Card>

              {/* Instagram */}
              <Card className="p-6 text-center">
                <Instagram className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Instagram
                </h3>
                <a
                  href="https://instagram.com/[Instagram]"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  @[Instagram]
                </a>
              </Card>
            </div>

            {/* Formulário */}
            <div className="max-w-2xl mx-auto">
              <Card className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Envie uma Mensagem
                </h2>

                {submitted ? (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                    <p className="text-green-800 font-medium">
                      ✓ Mensagem enviada com sucesso! Entraremos em contato em
                      breve.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Nome */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Nome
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

                    {/* Assunto */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Assunto
                      </label>
                      <Input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Assunto da mensagem"
                        required
                      />
                    </div>

                    {/* Mensagem */}
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Mensagem
                      </label>
                      <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Sua mensagem aqui..."
                        rows={6}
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
                      Enviar Mensagem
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

