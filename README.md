# 📸 Clone da Tela de Cadastro do Instagram

Este projeto recria a tela de **cadastro do Instagram** utilizando **React + Vite** e **Tailwind CSS**, com foco em **responsividade, fidelidade visual e boas práticas de front-end**.  
O objetivo é replicar o layout oficial (cores, fontes, espaçamentos e comportamento responsivo) apenas com classes utilitárias do Tailwind.

---

## 🚀 Tecnologias Utilizadas

- ⚛️ **React** — para construção da interface  
- ⚡ **Vite** — para ambiente rápido de desenvolvimento  
- 🎨 **Tailwind CSS** — para estilização 100% em classes utilitárias  
- 🧩 **@tailwindcss/postcss** — integração moderna com PostCSS  

---

## 🛠️ Instalação e Execução

Clone este repositório:


git clone https://github.com/Guilherm-franca/Login_Instagram.git
Entre na pasta do projeto:


cd Login_Instagram
Instale as dependências:

npm install
Execute o servidor de desenvolvimento:

## npm run dev

Abra no navegador:

👉 http://localhost:5173

🧱 Estrutura do Projeto
ruby
Copiar código
src/
 ├─ App.jsx           # Componente principal com a tela de cadastro
 ├─ index.css         # Importação do Tailwind
 ├─ assets/           # Imagens locais (mock do celular e ícones)
 ├─ main.jsx          # Ponto de entrada do React
tailwind.config.js    # Configuração do Tailwind
postcss.config.js     # Integração com o plugin @tailwindcss/postcss
vite.config.js        # Configuração do Vite
🎨 Layout e Responsividade
A página é dividida em duas colunas no desktop:

📱 Lado esquerdo: imagem ilustrativa do aplicativo no celular

🧾 Lado direito: formulário de cadastro com campos, botão e ícones da App Store / Google Play

No mobile, o layout se adapta:

A imagem do celular é ocultada (hidden md:flex)

O formulário ocupa toda a tela com espaçamento centralizado

🧠 Como Funciona
A página foi construída inteiramente com classes do Tailwind, sem CSS adicional.
O componente App.jsx contém:

Campos de formulário (nome, e-mail, senha, etc.)

Botão de cadastro com hover

Texto explicativo e links de termos

Seção “Baixe o aplicativo” com ícones oficiais

Responsividade via flex-col md:flex-row e hidden md:flex

💻 Requisitos
Node.js v18+

npm ou yarn

Navegador atualizado

📄 Licença
Este projeto foi desenvolvido para fins educacionais.
Sinta-se à vontade para clonar, modificar e estudar o código.

👨‍💻 Desenvolvido por Guilherme Alexandre
💬 “Aprender é recriar o que já existe — e fazer melhor.”
```bash