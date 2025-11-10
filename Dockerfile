# 1. Imagem Base: Usar uma imagem oficial e leve do Node.js
FROM node:18-alpine

# 2. Diretório de Trabalho: Define o diretório dentro do contêiner
WORKDIR /usr-src/app

# 3. Copiar arquivos de dependência:
# Copia o package.json (e package-lock.json se existir)
COPY package*.json ./

# 4. Instalar Dependências:
# (Mesmo que não tenhamos, é uma boa prática)
RUN npm install

# 5. Copiar o código-fonte:
# Copia o resto dos arquivos (como index.js) para o contêiner
COPY . .

# 6. Expor a Porta:
# Informa ao Docker que o contêiner escuta na porta 3000
EXPOSE 3000

# 7. Comando de Execução:
# O comando para iniciar a aplicação (o script "start" do package.json)
CMD [ "npm", "start" ]