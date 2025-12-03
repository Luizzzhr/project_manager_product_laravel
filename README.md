# Product Manager - Laravel + React

Sistema de gerenciamento de produtos (CRUD completo) desenvolvido com Laravel 12 no backend e React + Vite no frontend.

## Descrição

Aplicação full-stack para gerenciamento de produtos com as seguintes funcionalidades:
- Listagem de produtos
- Cadastro de produtos
- Edição de produtos
- Exclusão de produtos
- Validação de dados
- Notificações em tempo real

## Tecnologias

### Backend
- Laravel 12
- PHP 8.2+
- MySQL 8.0

### Frontend
- React 19
- Vite
- Bootstrap

### Infraestrutura
- Docker & Docker Compose
- Nginx
- PHP-FPM

## Como Rodar o Projeto

### 🐳 Com Docker (Recomendado)

**1. Clone o repositório**
```bash
git clone <url-do-repositorio>
cd project_manager_product_laravel
```

**2. Suba os containers**
```bash
docker compose up -d --build
```

**3. Acesse a aplicação**
- Frontend: http://localhost:5173
- Backend API: http://localhost:8001/api/products
- MySQL: localhost:3307 (usuário: `root` / senha: `root`)

**Pronto!** O Docker irá automaticamente:
- Instalar todas as dependências
- Configurar o banco de dados
- Executar as migrations
- Iniciar os servidores

### 💻 Sem Docker (Manual)

**1. Clone o repositório**
```bash
git clone <url-do-repositorio>
cd project_manager_product_laravel
```

**2. Configure o Backend**
```bash
cd crud-api
composer install
cp .env.example .env
php artisan key:generate
```

Edite o arquivo `.env` e configure o banco de dados:
```env
DB_DATABASE=products
DB_USERNAME=root
DB_PASSWORD=sua_senha
```

Crie o banco e execute as migrations:
```sql
CREATE DATABASE products;
```
```bash
php artisan migrate
```

**3. Configure o Frontend**
```bash
cd front-react
npm install
```

**4. Execute os servidores**

Terminal 1 (Backend):
```bash
cd crud-api
php artisan serve
```

Terminal 2 (Frontend):
```bash
cd front-react
npm run dev
```

Acesse: http://localhost:5173

## Licença

MIT
