# Tech Challenge - Fase 02: Blog API

## 📋 Descrição
API RESTful desenvolvida em Node.js para gerenciamento de postagens de blog. Este projeto simula a refatoração de um sistema legado (anteriormente em Low-Code/OutSystems) para uma arquitetura High-Code moderna, escalável e containerizada.

## 🚀 Tecnologias
- **Node.js** (Runtime Javascript)
- **Express** (Framework Web)
- **MongoDB & Mongoose** (Banco de Dados NoSQL e ODM)
- **Docker & Docker Compose** (Containerização e Orquestração)
- **Swagger UI** (Documentação Interativa)
- **Jest** (Testes Automatizados)

## 📦 Como Rodar

### Pré-requisitos
- Docker Desktop instalado e rodando.

### Passo a Passo
1. Clone este repositório em sua máquina.
2. Abra o terminal na pasta raiz do projeto.
3. Execute o comando para subir o ambiente (API + Banco de Dados):
   ```bash
   docker compose up --build
> **Nota:** Dependendo da sua versão do Docker, use `docker-compose up --build`

4. Aguarde os logs de inicialização. Quando aparecer "Servidor rodando na porta 3000", a aplicação está pronta.

## 📄 Documentação da API (Swagger)
A documentação completa e interativa dos endpoints está disponível através do Swagger UI.
Acesse no seu navegador:

👉 **[http://localhost:3000/api-docs](http://localhost:3000/api-docs)**

Lá você poderá testar todas as rotas (GET, POST, PUT, DELETE) diretamente pela interface.

## 🔗 Endpoints Principais
Abaixo, um resumo das rotas disponíveis. Para detalhes de contrato (payloads e respostas), consulte o Swagger acima.

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| **GET** | `/posts` | Lista todas as postagens cadastradas |
| **POST** | `/posts` | Cria uma nova postagem (Requer: titulo, conteudo, autor) |
| **GET** | `/posts/:id` | Retorna os detalhes de uma postagem específica |
| **PUT** | `/posts/:id` | Atualiza os dados de uma postagem existente |
| **DELETE** | `/posts/:id` | Remove uma postagem do banco de dados |
| **GET** | `/posts/search?q=termo` | Busca postagens contendo o termo no título ou conteúdo |

## 🧪 Testes Automatizados
O projeto possui uma suíte de testes unitários configurada com Jest, garantindo a integridade das funções críticas.

Para executar os testes (certifique-se de ter o Node.js instalado localmente ou rode dentro do container):

```bash
npm test