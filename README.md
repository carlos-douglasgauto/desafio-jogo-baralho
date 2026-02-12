# Desafio Jogo de Baralho

## Estrutura do Projeto

- **backend/**: API em .NET 8 (C#)
- **frontend/**: Aplicação Angular 17
- **docker-compose.yml**: Orquestração dos containers

## Pré-requisitos

- Docker e Docker Compose instalados.

## Como rodar

1. No terminal, na raiz do projeto, execute:
   ```bash
   docker-compose up --build
   ```
2. Acesse o frontend em: http://localhost:4200
3. O backend estará rodando em: http://localhost:8080

## Funcionalidades

- Criar Baralho (API Deck of Cards)
- Distribuir Cartas (5 por jogador)
- Finalizar Jogo (Retornar cartas)

## Detalhes Técnicos

- **Back-end**: Segue princípios SOLID. `ApiClient` isolado para comunicação externa. `JogoService` isolado para lógica. `Controllers` limpos.
- **Front-end**: Angular standalone components. Design responsivo e "Premium" com CSS customizado.

## Testes

Para testar a API, você pode usar o Swagger em http://localhost:8080/swagger (se em modo Develop e configurado) ou usar ferramentas como Postman.
