# 📚 BuscAutor — Explorador de Autores de Livros

Aplicação feita em **React** para a disciplina, que consome uma API gratuita
para buscar informações sobre autores de livros.

## 🎯 Objetivo

Pesquisar o nome de um autor e mostrar: foto (quando disponível), anos de
vida, obra mais conhecida e quantidade de obras catalogadas.

## 🔍 Pesquisa de APIs gratuitas

Antes de escolher a API, comparei algumas opções:

| API | Tema | Precisa de chave/cadastro? |
|---|---|---|
| REST Countries (v5) | Países | Sim (a versão antiga e gratuita foi descontinuada) |
| OMDb / TMDB | Filmes | Sim (cadastro gratuito, mas exige chave) |
| **Open Library** | Livros e autores | **Não** |

Escolhi a **Open Library**, mantida pelo **Internet Archive**, porque é
gratuita, não exige cadastro nem chave de API, e é uma das APIs públicas
mais estáveis que existem (referência em projetos de catalogação de livros
no mundo todo).

**Endpoint usado:**
```
https://openlibrary.org/search/authors.json?q={nome do autor}
```

**Foto do autor (Open Library Covers API):**
```
https://covers.openlibrary.org/a/olid/{id do autor}-L.jpg
```

## 🛠️ Bibliotecas instaladas

| Biblioteca | Tipo | Para que serve |
|---|---|---|
| `react` | dependência | biblioteca principal, cria os componentes |
| `react-dom` | dependência | conecta o React com o HTML da página |
| `vite` | dev dependência | servidor de desenvolvimento e build do projeto |
| `@vitejs/plugin-react` | dev dependência | permite o Vite entender arquivos `.jsx` |

## 📁 Estrutura do projeto

```
src/
├── main.jsx               -> ponto de entrada do React
├── App.jsx                -> componente principal (busca os dados e guarda o estado)
├── index.css               -> estilos
└── components/
    ├── Header.jsx           -> componente do cabeçalho
    ├── Pesquisa.jsx         -> componente do formulário de busca
    └── Autor.jsx             -> componente que mostra os dados do autor
```

## ⚡ Eventos usados

- `onChange` no campo de texto (atualiza o que foi digitado)
- `onSubmit` no formulário (dispara a busca)
- `onClick` no botão "Limpar" (limpa o resultado)
- `onError` na imagem (mostra um ícone 📖 quando o autor não tem foto)

## ▶️ Como rodar o projeto localmente

É preciso ter o [Node.js](https://nodejs.org/) instalado.

1. Extraia o .zip e abra a pasta no terminal
2. Instale as dependências:
   ```
   npm install
   ```
3. Inicie o projeto:
   ```
   npm run dev
   ```
4. Abra o endereço que aparecer no terminal (ex: http://localhost:5173)
5. Digite o nome de um autor, ex: `Machado de Assis`, `J.K. Rowling`, `Mark Twain`

Consumindo uma API com React Js - Desenvolvimento web front end