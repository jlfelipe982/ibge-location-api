const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const dbPath = path.join(__dirname, '..', 'data', 'db.json');

function lerLocais() {
  try {
    if (!fs.existsSync(dbPath)) {
      fs.writeFileSync(dbPath, JSON.stringify([], null, 2));
    }
    const conteudo = fs.readFileSync(dbPath, 'utf-8');
    return JSON.parse(conteudo);
  } catch (erro) {
    console.error('Erro ao ler o banco de dados:', erro);
    return [];
  }
}

function salvarLocais(lista) {
  fs.writeFileSync(dbPath, JSON.stringify(lista, null, 2));
}

// ROTA GET: Retorna todos os locais marcados
router.get('/locais', (req, res) => {
  const locais = lerLocais();
  return res.status(200).json(locais.reverse());
});

// ROTA POST: Salva o destino marcado junto com os dados do IBGE
router.post('/locais', (req, res) => {
  const {
    titulo,
    objetivo,
    bairro,
    latitude,
    longitude,
    codigoIbge,
    municipio,
    uf,
    microrregiao,
    mesorregiao,
    regiaoImediata
  } = req.body;

  if (!titulo || !objetivo || !latitude || !longitude || !codigoIbge) {
    return res.status(400).json({
      erro: 'Campos obrigatórios ausentes: titulo, objetivo, latitude, longitude e codigoIbge.'
    });
  }

  const locais = lerLocais();

  const novoLocal = {
    id: Date.now().toString(),
    titulo,
    objetivo,
    bairro: bairro || 'Bairro não identificado',
    latitude,
    longitude,
    ibge: {
      codigo: codigoIbge,
      municipio: municipio || 'Recife',
      uf: uf || 'PE',
      microrregiao: microrregiao || 'Recife',
      mesorregiao: mesorregiao || 'Metropolitana do Recife',
      regiaoImediata: regiaoImediata || 'Recife'
    },
    dataCriacao: new Date().toLocaleDateString('pt-BR')
  };

  locais.push(novoLocal);
  salvarLocais(locais);

  return res.status(201).json(novoLocal);
});

// ROTA PUT: Edita o título e o objetivo de um local já salvo
router.put('/locais/:id', (req, res) => {
  const { id } = req.params;
  const { titulo, objetivo } = req.body;

  if (!titulo || !objetivo) {
    return res.status(400).json({
      erro: 'Os campos titulo e objetivo são obrigatórios para edição.'
    });
  }

  const locais = lerLocais();
  const indice = locais.findIndex((item) => item.id === id);

  if (indice === -1) {
    return res.status(404).json({ erro: 'Local não encontrado.' });
  }

  locais[indice] = {
    ...locais[indice],
    titulo: titulo.trim(),
    objetivo: objetivo.trim()
  };

  salvarLocais(locais);
  return res.status(200).json(locais[indice]);
});

// ROTA DELETE: Remove um local salvo pelo ID
router.delete('/locais/:id', (req, res) => {
  const { id } = req.params;
  const locais = lerLocais();
  const novaLista = locais.filter((item) => item.id !== id);

  if (novaLista.length === locais.length) {
    return res.status(404).json({ erro: 'Local não encontrado para exclusão.' });
  }

  salvarLocais(novaLista);
  return res.status(200).json({ mensagem: 'Local excluído com sucesso.' });
});

module.exports = router;