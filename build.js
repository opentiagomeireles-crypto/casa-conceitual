const fs = require('fs');
const path = require('path');

const produtosDir = path.join(__dirname, 'produtos');
let produtos = [];

if (fs.existsSync(produtosDir)) {
  const files = fs.readdirSync(produtosDir);
  files.forEach(file => {
    if (file.endsWith('.md')) {
      const content = fs.readFileSync(path.join(produtosDir, file), 'utf8');
      
      // Extraindo os dados básicos (título, preço e condição) do arquivo .md
      const titleMatch = content.match(/title:\s*(.*)/);
      const priceMatch = content.match(/price:\s*(.*)/);
      const conditionMatch = content.match(/condition:\s*(.*)/);
      
      // Se a imagem for adicionada pelo painel, ela virá num campo body ou img
      // Por enquanto, deixamos uma imagem padrão se não houver
      
      produtos.push({
        title: titleMatch ? titleMatch[1].trim() : 'Sem nome',
        price: priceMatch ? priceMatch[1].trim() : 'Sob consulta',
        condition: conditionMatch ? conditionMatch[1].trim() : 'novo',
        // Você pode adicionar mais campos aqui conforme for criando no painel
      });
    }
  });
}

// Salva o arquivo produtos.json na raiz para o site ler
fs.writeFileSync(path.join(__dirname, 'produtos.json'), JSON.stringify(produtos, null, 2));
console.log('Arquivo produtos.json gerado com sucesso!');
