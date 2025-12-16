
# MyDocs

MyDocs é um projeto Fullstack criado para armazenar e baixar arquivos pessoais com facilidade. Foi desenvolvido com a premissa de ser um projeto voltado ao Self-Hosted, portanto caso queira utilizar e modificar sinta-se livre. Este projeto faz parte dos meus projetos pessoais dedicados ao meu portfólio.

[🇺🇸 English Version](https://github.com/andbmarques/mydocs)

[Portfolio](https://andbmarques.github.io/portfolio) | [Demo - Em breve](https://github.com/andbmarques/mydocs) | [Linkedin](https://linkedin.com/in/andbmarques)


## Index

- [Funcionalidades](#-funcionalidades)
- [Stack](#-stack-utilizada)
- [Roadmap](#-roadmap)
- [Contribuindo](#-contribuindo)
- [Rodando os Testes](#-rodando-os-testes)
- [Rodando Localmente](#-rodando-localmente)
- [Documentação da API](#-documentacao-da-api)
- [Suporte](#-suporte)
## Funcionalidades

- Upload e Download de Arquivos
- Multiplos Usuários com Uploads Privados
- Download e Upload em Massa


## Stack utilizada

**Front-end:** React, ChakraUI, React-Router, Axios

**Back-end:** Node, Express, Sequelize, Multer, Jest

**Database:** MariaDB


## Roadmap

- [x]  Upload e Download de Arquivos
- [x]  Autenticação
- [ ]  Suporte a dispostivos mobile
- [ ]  Cadastro e gerenciamento de Usuários
- [ ]  Diretórios e Arquivos Públicos



## Contribuindo

Contribuições são sempre bem-vindas!

Veja as informações necessárias neste documento, desenvolva e suba seu PR.


## Rodando os testes

Para rodar os testes, rode o seguinte comando (Dísponivel apenas no Back-end)

Certifique-se que o arquivo .env.test foi criado de acordo com o modelo normal, utilize um Database diferente para rodas os testes (Ex.: mydocstest)

```bash
  npm run test
```


## Rodando localmente

#### Clone o projeto

```bash
  git clone https://github.com/andbmarques/mydocs
```

#### Entre nos diretórios Client e Server do projeto

```bash
  cd mydocs/server
  cd mydocs/client
```

#### Instale as dependências em cada pasta

```bash
  npm install
```

#### Configure o .env em ambas as pastas

server/.env
```bash
PORT=4000

DB_HOST=localhost
DB_PORT=3306
DB_USER=user
DB_PASS=password
DB_NAME=mydocs

JWT_SECRET=secret
JWT_EXPIRES=2h
```

client/.env
```bash
REACT_APP_API_URL=localhost:4000
```

#### Inicie o Servidor e Client

server/
```bash
  npm run dev
```

client/
```bash
  npm start
```


## Documentação da API

### Users

#### Retorna o usuário pelo ID

```http
  GET /user/${id}
```

#### Criar usuário

```http
  POST /user/
```

| Parâmetro   | Tipo       | Descrição                                   |
| :---------- | :--------- | :------------------------------------------ |
| `username`      | `string` | **Obrigatório**. Username do usuário |
| `password`      | `string` | **Obrigatório**. Senha do usuário |

#### createUser(req, res)

Recebe os parametros usuário e senha e retorna o User criado.

#### Editar usuário

```http
  PUT /user/${id}
```

| Parâmetro   | Tipo       | Descrição                                   |
| :---------- | :--------- | :------------------------------------------ |
| `username`      | `string` | Username do usuário |
| `password`      | `string` | Senha do usuário |

| Header   | Tipo       | Descrição                                   |
| :---------- | :--------- | :------------------------------------------ |
| `Authorization`      | `string` | **Obrigatório**. Token de autenticação |

#### Deletar usuário

```http
  DELETE /user/${id}
```

| Parâmetro   | Tipo       | Descrição                                   |
| :---------- | :--------- | :------------------------------------------ |
| `username`      | `string` | Username do usuário |
| `password`      | `string` | Senha do usuário |

| Header   | Tipo       | Descrição                                   |
| :---------- | :--------- | :------------------------------------------ |
| `Authorization`      | `string` | **Obrigatório**. Token de autenticação |

### Auth

#### Logar Usuário

```http
  POST /auth/login
```

| Parâmetro   | Tipo       | Descrição                                   |
| :---------- | :--------- | :------------------------------------------ |
| `username`      | `string` | **Obrigatório**. Username do usuário |
| `password`      | `string` | **Obrigatório**. Senha do usuário |

#### Validar Usuário

```http
  GET /auth/me
```

| Header   | Tipo       | Descrição                                   |
| :---------- | :--------- | :------------------------------------------ |
| `Authorization`      | `string` | **Obrigatório**. Token de autenticação |

### Files

#### Obter todos os arquivos do Usuário

```http
  GET /file/
```

| Header   | Tipo       | Descrição                                   |
| :---------- | :--------- | :------------------------------------------ |
| `Authorization`      | `string` | **Obrigatório**. Token de autenticação |

#### Obter arquivo pelo ID

```http
  GET /file/${id}
```

| Header   | Tipo       | Descrição                                   |
| :---------- | :--------- | :------------------------------------------ |
| `Authorization`      | `string` | **Obrigatório**. Token de autenticação |

#### Fazer upload de arquivo

```http
  POST /file/upload
```

| Parâmetro   | Tipo       | Descrição                                   |
| :---------- | :--------- | :------------------------------------------ |
| `file`      | `multipart/form-data` | Arquivo a ser enviado |

| Header   | Tipo       | Descrição                                   |
| :---------- | :--------- | :------------------------------------------ |
| `Authorization`      | `string` | **Obrigatório**. Token de autenticação |

#### Deletar arquivo

```http
  DELETE /file/${id}
```
| Header   | Tipo       | Descrição                                   |
| :---------- | :--------- | :------------------------------------------ |
| `Authorization`      | `string` | **Obrigatório**. Token de autenticação |


## Suporte

Para suporte, mande um email para andbmarques@gmail.com ou reporte uma Issue no repositório.


## Autores

- [@andbmarques](https://www.github.com/andbmarques)

