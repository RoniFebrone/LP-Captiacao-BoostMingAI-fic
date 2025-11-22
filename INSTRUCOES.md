# 🚀 Instruções de Instalação e Uso

## 📦 Instalação

1. **Instale as dependências:**
```bash
npm install
```

2. **Execute o projeto em desenvolvimento:**
```bash
npm run dev
```

3. **Acesse no navegador:**
Abra [http://localhost:3000](http://localhost:3000)

## 🎨 Personalização

### Cores
As cores principais podem ser ajustadas no arquivo `tailwind.config.js`:
- `primary`: Tons de roxo
- `neon`: Cores neon (rosa, azul, roxo)

### Conteúdo
Todos os textos e informações podem ser editados diretamente nos componentes em `/components`:
- `Hero.tsx`: Título e subtítulo principal
- `Benefits.tsx`: Lista de benefícios
- `Content.tsx`: O que o usuário vai aprender
- `Bonuses.tsx`: Bônus exclusivos
- `Pricing.tsx`: Preço e oferta
- `Testimonials.tsx`: Depoimentos
- `FAQ.tsx`: Perguntas frequentes

### Imagens
Para adicionar imagens reais:
1. Coloque os arquivos na pasta `/public`
2. Atualize as referências nos componentes usando `/nome-do-arquivo.jpg`

### Links e CTAs
Atualize os links de compra e formulários:
- `Header.tsx`: Link "Comprar Agora"
- `Pricing.tsx`: Botão de compra principal
- `LeadCapture.tsx`: Integração com seu serviço de email (Mailchimp, ConvertKit, etc.)

## 🔧 Integrações

### Formulário de Captura (LeadCapture)
Atualmente o formulário está com uma simulação. Para integrar com um serviço real:

1. **Mailchimp:**
```typescript
const response = await fetch('/api/subscribe', {
  method: 'POST',
  body: JSON.stringify({ email }),
})
```

2. **ConvertKit:**
```typescript
const response = await fetch('https://api.convertkit.com/v3/forms/{FORM_ID}/subscribe', {
  method: 'POST',
  body: JSON.stringify({ email, api_key: 'YOUR_API_KEY' }),
})
```

### Botão de Compra
Substitua o `href="#"` nos botões de compra por:
- Link do Hotmart
- Link do Kiwify
- Link do checkout personalizado
- Link do Stripe/PayPal

## 📱 Responsividade

A landing page é totalmente responsiva e foi testada para:
- Mobile (320px+)
- Tablet (768px+)
- Desktop (1024px+)
- Large Desktop (1280px+)

## 🌙 Modo Dark/Light

O modo dark/light está totalmente funcional e:
- Salva a preferência do usuário no localStorage
- Respeita a preferência do sistema no primeiro acesso
- Pode ser alternado pelo botão no header e footer

## ✨ Animações

Todas as animações usam Framer Motion:
- Scroll reveal em todas as seções
- Hover effects nos botões e cards
- Transições suaves entre estados
- Animações de entrada ao carregar a página

## 🚀 Deploy

### Vercel (Recomendado)
1. Faça push do código para o GitHub
2. Conecte o repositório na Vercel
3. Deploy automático!

### Netlify
1. Conecte o repositório
2. Build command: `npm run build`
3. Publish directory: `.next`

### Outros
```bash
npm run build
npm start
```

## 📝 Checklist Antes de Publicar

- [ ] Atualizar todos os textos e informações
- [ ] Adicionar imagens reais (ebook, mockups)
- [ ] Configurar links de compra reais
- [ ] Integrar formulário de captura
- [ ] Testar em diferentes dispositivos
- [ ] Verificar modo dark/light
- [ ] Testar todas as animações
- [ ] Adicionar Google Analytics (opcional)
- [ ] Configurar SEO (meta tags, Open Graph)
- [ ] Testar performance (Lighthouse)

## 🎯 Próximos Passos

1. **SEO:** Adicione mais meta tags em `app/layout.tsx`
2. **Analytics:** Integre Google Analytics ou Plausible
3. **A/B Testing:** Teste diferentes CTAs e cores
4. **Tracking:** Adicione pixel do Facebook/Google Ads
5. **Chat:** Adicione um chat widget (Intercom, Tawk.to)

---

**Desenvolvido com ❤️ para BoostMind AI Ficticio**

