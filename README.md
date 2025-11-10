# Aplicação Web Node.js com Docker

Este projeto é um exercício para criar uma aplicação web simples em Node.js e empacotá-la usando Docker, como parte de uma atividade acadêmica.

A aplicação gera um arquivo `data.json` na inicialização contendo a data e hora local do sistema (do contêiner) e expõe um servidor web na porta 3000 que exibe esse JSON.

## Como Construir e Executar

É necessário ter o **Docker** instalado e em execução.

### 1. Construir a Imagem

No terminal, na pasta raiz do projeto, execute o comando abaixo para construir a imagem Docker. O `-t` dá um nome (tag) para a imagem.

```bash
docker build -t meu-app-node .
```

### 2. Executar o Contêiner

Após a imagem ser construída, execute o contêiner com o comando:

```bash
docker run -d -p 3000:3000 --name meu-app-container meu-app-node
```

* `-d`: Modo "detached" (roda em segundo plano).
* `-p 3000:3000`: Mapeia a porta 3000 do seu PC para a porta 3000 do contêiner.
* `--name`: Dá um nome amigável ao contêiner.

### 3. Testar a Aplicação

Com o contêiner rodando, acesse no seu navegador:
[http://localhost:3000](http://localhost:3000)

A resposta esperada será um JSON similar a este:
```json
{
  "timedate": "2025-11-10T18:21:59.904+00:00"
}
```