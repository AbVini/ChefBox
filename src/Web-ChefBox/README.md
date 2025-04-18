
---

# Estrutura de Pastas do Projeto

```
src/
│
├── assets/         # Imagens, ícones, fontes e outros arquivos estáticos.
│
├── components/     # Componentes reutilizáveis da aplicação (botões, inputs, cards, etc).
│   └── ui/         # Componentes visuais puros, geralmente vindos do shadcn/ui ou criados com Tailwind.
│
├── pages/          # Páginas principais da aplicação (Home, Login, About, etc). Cada arquivo representa uma rota.
│
├── routes/         # Definição centralizada das rotas usando React Router.
│
├── hooks/          # Custom hooks do React para lógica reutilizável (ex: useAuth, useFetch).
│
├── lib/            # Funções utilitárias, helpers, validações, configuração de API, schemas, etc.
│
├── context/        # Contextos globais do React (ex: AuthContext, ThemeContext).
│
├── styles/         # Arquivos globais de estilo (index.css, tailwind.css, variáveis CSS, etc).
│
├── App.tsx         # Componente principal da aplicação, geralmente responsável por layouts e rotas.
├── main.tsx        # Ponto de entrada da aplicação, onde o ReactDOM renderiza o App.
└── vite-env.d.ts   # Arquivo de tipos gerado pelo Vite para suporte ao TypeScript.
```

---

## 📚 Documentações Oficiais Úteis

- [shadcn/ui](https://ui.shadcn.com/docs/installation/vite)
- [React Hook Form](https://react-hook-form.com/get-started)
- [React Router](https://reactrouter.com/en/main)
- [TanStack Query (React Query)](https://tanstack.com/query/latest/docs/framework/react/overview)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/docs/installation)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Vite](https://vitejs.dev/guide/)

---

## 💡 Dicas

- Mantenha os componentes genéricos em `components/` e páginas específicas em `pages/`.
- Use a pasta `hooks/` para lógica que será usada em mais de um lugar.
- Coloque funções auxiliares, validações e configurações de API em `lib/`.
- Utilize `context/` para estados globais compartilhados entre vários componentes.
- Os estilos globais ficam em `styles/`, enquanto estilos específicos podem ser aplicados diretamente nos componentes via Tailwind CSS.
- As rotas devem ser centralizadas em `routes/` para facilitar manutenção e escalabilidade.

---
