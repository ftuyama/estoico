# Memento

Um ritual diário de clareza inspirado no estoicismo, na filosofia e na psicologia.

## Preview local

```bash
npm run preview
```

Abra [http://localhost:8000](http://localhost:8000).

O site é estático, sem dependências ou backend, e pode ser publicado pelo GitHub Pages.

## Idiomas

O conteúdo existe em oito idiomas, cada um em seu próprio diretório e com metadados `hreflang` recíprocos:

| Idioma            | URL    |
| ----------------- | ------ |
| pt-BR             | `/`    |
| Inglês            | `/en/` |
| Espanhol          | `/es/` |
| Francês           | `/fr/` |
| Alemão            | `/de/` |
| Italiano          | `/it/` |
| Japonês           | `/ja/` |
| Chinês (simpl.)   | `/zh/` |

Cada diretório tem seu próprio `index.html` e `script.js` com os 30 rituais traduzidos. Ao adicionar um idioma, crie o diretório, inclua os links `hreflang` em todas as páginas existentes e registre a URL no `sitemap.xml`.
