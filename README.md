# MGS Vault Frontend

Frontend da aplicação **MGS Vault**, desenvolvido com **React**, **Tailwind CSS**, **Lucide React** e **Axios** para integração com o backend de criptografia.

---

## Tecnologias

* React 19.x
* Tailwind CSS 4.x
* Lucide React (ícones)
* Axios (para requisições HTTP)
* Vite (bundler e dev server)

---

## Funcionalidades

* Interface única para encriptar e desencriptar mensagens
* Envio de mensagens para backend via Axios
* Visualização de mensagens criptografadas e descriptografadas
* Layout responsivo com Tailwind CSS
* Footer com links do GitHub e LinkedIn com ícones do Lucide React
* Exibição de uma imagem de exemplo do projeto

---

## Configuração

### Pré-requisitos

* Node.js >=18
* NPM
* Navegador moderno

### Como rodar

```bash
git clone <seu-repo-frontend-url>
cd mgs-vault-frontend
npm install
npm run dev
```

A aplicação estará disponível em: `http://localhost:5173`

> Certifique-se de que o backend esteja rodando em `http://localhost:8080`.

---

## Estrutura da Aplicação

* **App.tsx**: componente principal com as seções de encriptar e desencriptar
* **index.css**: configuração do Tailwind CSS
* **main.tsx**: ponto de entrada da aplicação
* **assets/example.png**: imagem de exemplo (para referência no GitHub)

### Componentes principais

1. **Encriptador**

   * Input de mensagem
   * Input de senha
   * Botão para enviar a mensagem para `/api/crypto/encrypt`
   * Campo para exibir resultado

2. **Desencriptador**

   * Input de mensagem criptografada
   * Input de senha
   * Botão para enviar a mensagem para `/api/crypto/decrypt`
   * Campo para exibir resultado

3. **Footer**

   * Links do GitHub e LinkedIn com ícones do Lucide React

4. **Imagem de exemplo**

   * Exibida como link para o repositório do GitHub, mostrando como a aplicação se apresenta:

<br>

[![Screenshot](https://github.com/luiz01204/msgVault-frontend/blob/main/src/assets/example.png)](https://github.com/seuusuario/mgsvault-frontend/blob/main/assets/example.png)

<br>

---

## Integração com Backend

* **Axios** é usado para enviar requisições POST para o backend:

```ts
const res = await axios.post('http://localhost:8080/api/crypto/encrypt', {
  message: encryptMessage,
  password: encryptPassword
});
```

* Configurar CORS no backend é essencial para que o front possa consumir a API.

