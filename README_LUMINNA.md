# Luminna - Site Corporativo

Site institucional profissional para Luminna, ateliê de velas aromáticas, difusores, essências e sabonetes artesanais.

## 🎨 Identidade Visual

### Paleta de Cores
- **Âmbar (Primária):** #C28840
- **Dourado Fosco (Destaque):** #C8A96A
- **Carvão (Texto/Logo):** #222222
- **Marfim Quente (Fundo):** #F6F1E9
- **Cinza Quente (Suporte):** #6B6460

### Tipografia
- **Títulos:** Playfair Display (600)
- **Texto/UI:** Inter (Regular/Medium)

### Logo e Monograma
- Wordmark: "Luminna" em Playfair Display 600
- Slogan: "luz que perfuma" em Inter 14-16pt
- Monograma: Letra "L" com chama em gradiente

## 📄 Páginas Implementadas

### 1. **Home** (`/`)
- Hero com wordmark e slogan
- Destaques de coleções (Lume, Bruma, Jardim, Orvalho)
- Grid de produtos em destaque (4-6 itens)
- Chamada final para explorar coleções

### 2. **Sobre** (`/sobre`)
- Manifesto (3 parágrafos sobre luz, aroma e aconchego)
- Processo artesanal e materiais
- Valores da marca (Autenticidade, Sustentabilidade, Qualidade, Conexão)

### 3. **Coleções** (`/colecoes`)
- Apresentação das 4 coleções com descrições detalhadas
- Fragrâncias por coleção (com placeholders para dados)
- Layout alternado com imagens

### 4. **Produtos** (`/produtos`)
- Grid de produtos com filtros por tipo (Vela, Difusor, Sabonete, Essência)
- Filtros por coleção (Lume, Bruma, Jardim, Orvalho)
- Cards de produto com pirâmide olfativa

### 5. **Contato** (`/contato`)
- Formulário de contato LGPD-compliant
- Canais de contato (E-mail, WhatsApp, Instagram)
- Validação de formulário lado cliente

### 6. **Atacado/Revenda** (`/atacado`)
- Apresentação da política B2B
- Benefícios para revendedores
- Formulário B2B com campos: Nome, Empresa, CNPJ, E-mail, WhatsApp, Cidade/UF

### 7. **Cuidados & Segurança** (`/cuidados`)
- Instruções de uso para velas (primeira queima, aparar pavio, tempo de queima)
- Instruções para difusores
- Instruções para sabonetes
- Instruções para essências
- FAQ sobre segurança

### 8. **Política de Privacidade** (`/privacidade`)
- Conformidade com LGPD
- Informações sobre coleta e uso de dados
- Direitos do usuário

### 9. **Termos de Uso** (`/termos`)
- Termos de serviço
- Política de trocas e devoluções
- Limitação de responsabilidade

## 🛠️ Estrutura do Projeto

```
client/
├── public/
│   ├── luminna-wordmark.svg      # Logo wordmark
│   ├── luminna-monogram.svg      # Monograma com chama
│   ├── robots.txt                # SEO
│   └── sitemap.xml               # Mapa do site
├── src/
│   ├── components/
│   │   ├── Header.tsx            # Cabeçalho com navegação
│   │   ├── Footer.tsx            # Rodapé
│   │   └── ProductCard.tsx       # Card de produto
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Collections.tsx
│   │   ├── Products.tsx
│   │   ├── Contact.tsx
│   │   ├── Wholesale.tsx
│   │   ├── SafetyGuide.tsx
│   │   ├── Privacy.tsx
│   │   ├── Terms.tsx
│   │   └── NotFound.tsx
│   ├── App.tsx                   # Roteamento
│   └── index.css                 # Estilos e variáveis de cor
```

## 🚀 Como Atualizar o Conteúdo

### 1. Atualizar Cores
Edite `/client/src/index.css` e modifique as variáveis CSS:
```css
:root {
  --primary: #C28840; /* Cor primária */
  --secondary: #C8A96A; /* Cor secundária */
  /* ... outras cores ... */
}
```

### 2. Atualizar Placeholders
Todos os dados dinâmicos estão marcados com placeholders entre colchetes:
- `[E-mail]` - Endereço de e-mail
- `[WhatsApp]` - Número de WhatsApp
- `[Instagram]` - Usuário do Instagram
- `[Endereço]` - Endereço físico
- `[CNPJ]` - CNPJ da empresa
- `[Preço]` - Preço do produto
- `[Fotos_produto]` - URLs das imagens

Procure por estes placeholders nos arquivos de página e substitua pelos dados reais.

### 3. Atualizar Produtos
Edite `/client/src/pages/Products.tsx` e atualize o array `allProducts`:
```tsx
const allProducts = [
  {
    id: "1",
    name: "Nome do Produto",
    collection: "Lume", // ou Bruma, Jardim, Orvalho
    type: "Vela", // ou Difusor, Sabonete, Essência
    image: "URL_DA_IMAGEM",
    price: "R$ XX,XX",
    topNote: "Nota de Topo",
    heartNote: "Nota de Coração",
    baseNote: "Nota de Fundo",
  },
  // ... mais produtos
];
```

### 4. Atualizar Coleções
Edite `/client/src/pages/Collections.tsx` e atualize o array `collections`:
```tsx
const collections = [
  {
    name: "Lume",
    description: "Descrição da coleção",
    fullDescription: "Descrição completa",
    fragrances: [
      { name: "Nome da Fragrância", notes: "Notas olfativas" },
      // ... mais fragrâncias
    ],
    // ...
  },
  // ... mais coleções
];
```

### 5. Atualizar Formulários
Os formulários estão em:
- `/client/src/pages/Contact.tsx` - Contato
- `/client/src/pages/Wholesale.tsx` - Atacado/Revenda

Você pode adicionar lógica de envio de e-mail ou integração com API de backend conforme necessário.

## 📱 Responsividade

O site é totalmente responsivo e otimizado para:
- Mobile (320px+)
- Tablet (768px+)
- Desktop (1024px+)

## ♿ Acessibilidade

- Contraste AA mínimo
- Alt text descritivo em imagens
- Navegação por teclado
- Semântica HTML apropriada

## 🔍 SEO

- Metadados únicos por página
- URLs canônicas
- Breadcrumbs
- Schema.org (JSON-LD) para Organization e Product
- Open Graph e Twitter Cards
- Sitemap.xml e robots.txt

## 🚀 Deploy

Para fazer deploy do site:

1. **Build:**
   ```bash
   pnpm build
   ```

2. **Resultado:**
   Os arquivos compilados estarão em `/dist/public`

3. **Deploy:**
   - Você pode fazer upload dos arquivos para qualquer serviço de hospedagem estática
   - Vercel, Netlify, GitHub Pages, Hostinger, etc.

## 📝 Checklist de Publicação

- [ ] Atualizar todos os placeholders com dados reais
- [ ] Adicionar imagens de produtos (URLs reais)
- [ ] Configurar e-mail para formulários de contato
- [ ] Testar formulários
- [ ] Verificar links internos
- [ ] Testar responsividade em dispositivos móveis
- [ ] Verificar acessibilidade (contraste, alt text)
- [ ] Configurar domínio personalizado
- [ ] Configurar SSL/HTTPS
- [ ] Testar velocidade do site
- [ ] Submeter sitemap aos mecanismos de busca

## 🎯 Próximos Passos

1. **E-commerce (Opcional):**
   - Integrar carrinho de compras
   - Integrar gateway de pagamento (Stripe, PayPal, etc.)
   - Gerenciar inventário

2. **CMS (Opcional):**
   - Integrar CMS headless para gerenciar produtos e conteúdo
   - Exemplo: Contentful, Sanity, etc.

3. **Analytics:**
   - Integrar Google Analytics
   - Rastrear comportamento do usuário

4. **Email Marketing:**
   - Integrar serviço de e-mail (Mailchimp, SendGrid, etc.)
   - Criar newsletter

## 📞 Suporte

Para dúvidas ou problemas, entre em contato através dos canais da Luminna.

---

**Desenvolvido com ❤️ para Luminna**

