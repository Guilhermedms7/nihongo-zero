# 🌸 Nihongo Zero — Japonês do Absoluto Zero

Aplicação web **100% estática, gratuita e sem backend** para ensinar Japonês do Absoluto Zero para falantes de Português Brasileiro, pronta para deploy gratuito no **Cloudflare Pages**.

## ✨ Funcionalidades Principais
- **Trilha Guiada em 4 Módulos (12 Lições Completas + 4 Mini-Diálogos):**
  1. *Boas-vindas ao Japonês & Primeiros Sons* (Hiragana/Katakana/Kanji em 1 min, Vogais, Linha K e cumprimentos).
  2. *Quem Sou Eu & Peças de Lego* (Novos Hiraganas, `Watashi wa ... desu`, partículas `は` e `か`).
  3. *Katakana Descomplicado & Pedidos* (Palavras estrangeiras como `コーヒー`, `ゲーム`, `テレビ`, `ホテル`, `これ/それ` e `... ください`).
  4. *Primeiras Ações & Números* (Números 1–10, verbos `-masu` sem conjugação por pessoa e partícula `を`).
- **Apoio Inteligente de Romaji:** Alterne globalmente entre *"Mostrar Romaji sempre"* e *"Esconder Romaji dos Kanas que já aprendi"*.
- **Áudio Nativo Gratuito (`ja-JP`):** Web Speech API com reprodução em velocidade normal (`1.0x`) e lenta (`0.65x`), mais aviso amigável de fallback.
- **Tabela Kana Completa (92 caracteres):** Todos os 46 Hiraganas e 46 Katakanas básicos com som, mnemônicos visuais criativos em português e palavra de exemplo.
- **Construtor de Frases em Blocos, Quizzes Explicativos, Chat Simulado e Flashcards Frente/Verso.**
- **Persistência Local + Backup JSON:** Salva progresso, XP, ofensiva diária e Kanas dominados no `localStorage`, com exportação e importação em `.json`.

## 🚀 Como Rodar Localmente

```bash
npm install
npm run dev
```

## ☁️ Deploy no Cloudflare Pages

1. Conecte o repositório no **Cloudflare Pages** (ou faça upload direto da pasta `dist`).
2. Configure o build:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. O arquivo `public/_redirects` (`/* /index.html 200`) é copiado automaticamente para `dist/_redirects`, garantindo suporte total às rotas SPA do React Router sem erro 404.
