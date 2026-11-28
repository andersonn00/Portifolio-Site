const express = require('express');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const app = express();
const PORTA = 3001;

const ARQUIVO_DADOS = path.join(__dirname, 'data', 'dados.json');
const ARQUIVO_PERFIL = path.join(__dirname, 'data', 'perfil.json');
const PASTA_UPLOADS = path.join(__dirname, 'uploads');

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(PASTA_UPLOADS));


const armazenamento = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, PASTA_UPLOADS);
  },
  filename: function (req, file, cb) {
    const nomeLimpo = file.originalname.replace(/\s+/g, '_');
    cb(null, Date.now() + '-' + nomeLimpo);
  },
});
const upload = multer({ storage: armazenamento });

function lerDados() {
  return JSON.parse(fs.readFileSync(ARQUIVO_DADOS, 'utf-8'));
}

function salvarDados(dados) {
  fs.writeFileSync(ARQUIVO_DADOS, JSON.stringify(dados, null, 2));
}

function lerPerfil() {
  return JSON.parse(fs.readFileSync(ARQUIVO_PERFIL, 'utf-8'));
}

app.get('/api/perfil', function (req, res) {
  res.json(lerPerfil());
});

app.put('/api/perfil', function (req, res) {
  const perfil = {
    nome: req.body.nome,
    escola: req.body.escola,
    turma: req.body.turma,
    sobre: req.body.sobre,
  };
  fs.writeFileSync(ARQUIVO_PERFIL, JSON.stringify(perfil, null, 2));
  res.json(perfil);
});

app.get('/api/itens', function (req, res) {
  let itens = lerDados();
  const area = req.query.area;
  const tipo = req.query.tipo;

  if (area) {
    itens = itens.filter(function (item) {
      return item.area === area;
    });
  }
  if (tipo) {
    itens = itens.filter(function (item) {
      return item.tipo === tipo;
    });
  }

  res.json(itens.reverse());
});

app.post('/api/itens', upload.single('arquivo'), function (req, res) {
  const titulo = req.body.titulo;
  const area = req.body.area;
  const tipo = req.body.tipo;

  if (!titulo || !area || !tipo) {
    return res.status(400).json({ erro: 'Título, área e tipo são obrigatórios' });
  }

  const dados = lerDados();

  const novo = {
    id: Date.now(),
    titulo: titulo,
    descricao: req.body.descricao || '',
    area: area,
    tipo: tipo,
    link: req.body.link || '',
    codigo: req.body.codigo || '',
    arquivo: '',
  };

  if (req.file) {
    novo.arquivo = req.file.filename;
  }

  dados.push(novo);
  salvarDados(dados);
  res.status(201).json(novo);
});

app.put('/api/itens/:id', upload.single('arquivo'), function (req, res) {
  const id = Number(req.params.id);
  const dados = lerDados();

  for (let i = 0; i < dados.length; i++) {
    if (dados[i].id === id) {
      dados[i].titulo = req.body.titulo;
      dados[i].descricao = req.body.descricao;
      dados[i].link = req.body.link;
      dados[i].codigo = req.body.codigo || '';

      if (req.file) {
        dados[i].arquivo = req.file.filename;
      }

      salvarDados(dados);
      return res.json(dados[i]);
    }
  }

  res.status(404).json({ erro: 'Item não encontrado' });
});

app.delete('/api/itens/:id', function (req, res) {
  const id = Number(req.params.id);
  const dados = lerDados();

  const restantes = dados.filter(function (item) {
    return item.id !== id;
  });

  salvarDados(restantes);
  res.json({ ok: true });
});

app.listen(PORTA, function () {
  console.log('Servidor rodando em http://localhost:' + PORTA);
});