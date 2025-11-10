const http = require('http');
const fs = require('fs');
const path = require('path');

// --- 1. Geração do arquivo data.json ---

// Pega a data/hora local atual
const now = new Date();

// Formata a data para ficar igual ao exemplo (ISO com fuso horário)
// Ex: 2025-11-10T14:30:00-03:00
const offset = now.getTimezoneOffset(); // Pega o fuso em minutos (ex: 180 para -03:00)
const offsetHours = Math.abs(Math.floor(offset / 60)).toString().padStart(2, '0');
const offsetMinutes = (Math.abs(offset) % 60).toString().padStart(2, '0');
const sign = offset > 0 ? '-' : '+'; // Inverte o sinal (getTimezoneOffset é o oposto)
const localISOTime = new Date(now.getTime() - (offset * 60000)).toISOString().slice(0, -1) + sign + offsetHours + ':' + offsetMinutes;

const data = {
  timedate: localISOTime
};

// Define o caminho do arquivo (na mesma pasta do index.js)
const dataPath = path.join(__dirname, 'data.json');

// Escreve o arquivo no disco
try {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
  console.log(`Arquivo data.json gerado com sucesso em ${dataPath}`);
} catch (err) {
  console.error('Erro ao gerar o arquivo data.json:', err);
  process.exit(1); // Encerra o app se não conseguir escrever o arquivo
}

// --- 2. Criação do Servidor Web ---

const PORT = 3000;

const server = http.createServer((req, res) => {
  // Responde que o conteúdo é JSON
  res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
  
  // Envia os dados (que já estão na memória) como resposta
  res.end(JSON.stringify(data));
});

server.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});