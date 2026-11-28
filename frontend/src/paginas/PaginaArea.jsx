import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AREAS, tiposDaArea, nomeDoTipo } from '../dados/categorias';
import CartaoItem from '../componentes/CartaoItem';
import FormularioItem from '../componentes/FormularioItem';

export default function PaginaArea() {
  const { slug } = useParams();

  const [tipo, setTipo] = useState('projeto');
  const [itens, setItens] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [formAberto, setFormAberto] = useState(false);
  const [itemEditando, setItemEditando] = useState(null);

  const area = AREAS.find(function (a) {
    return a.slug === slug;
  });
  const tipos = tiposDaArea(slug);

  function carregar() {
    setCarregando(true);
    fetch('/api/itens?area=' + slug + '&tipo=' + tipo)
      .then(function (resposta) {
        return resposta.json();
      })
      .then(function (dados) {
        setItens(dados);
        setCarregando(false);
      });
  }

  useEffect(function () {
    setTipo('projeto');
    setFormAberto(false);
    setItemEditando(null);
  }, [slug]);

  useEffect(function () {
    carregar();
  }, [slug, tipo]);

  function trocarTipo(novoTipo) {
    setTipo(novoTipo);
    setFormAberto(false);
    setItemEditando(null);
  }

  function abrirNovo() {
    setItemEditando(null);
    setFormAberto(true);
  }

  function abrirEdicao(item) {
    setItemEditando(item);
    setFormAberto(true);
  }

  function fecharFormulario() {
    setItemEditando(null);
    setFormAberto(false);
  }

  function aoSalvar() {
    fecharFormulario();
    carregar();
  }

  function apagar(id) {
    if (!confirm('Apagar este item?')) {
      return;
    }
    fetch('/api/itens/' + id, { method: 'DELETE' }).then(function () {
      carregar();
    });
  }

  if (!area) {
    return <p>Área não encontrada.</p>;
  }

  return (
    <section>
      <h1>{area.nome}</h1>

      <div className="filtros">
        {tipos.map(function (t) {
          return (
            <button
              key={t.valor}
              className={tipo === t.valor ? 'ativo' : ''}
              onClick={function () { trocarTipo(t.valor); }}
            >
              {t.nome}
            </button>
          );
        })}
      </div>

      {!formAberto && (
        <button className="botao-novo" onClick={abrirNovo}>
          + Adicionar em {nomeDoTipo(tipo)}
        </button>
      )}

      {formAberto && (
        <FormularioItem
          key={itemEditando ? itemEditando.id : 'novo'}
          area={slug}
          tipo={tipo}
          item={itemEditando}
          aoSalvar={aoSalvar}
          aoCancelar={fecharFormulario}
        />
      )}

      {carregando && <p>Carregando...</p>}
      {!carregando && itens.length === 0 && <p>Nada publicado aqui ainda.</p>}

      <div className="grade">
        {itens.map(function (item) {
          return (
            <CartaoItem
              key={item.id}
              item={item}
              aoEditar={abrirEdicao}
              aoApagar={apagar}
            />
          );
        })}
      </div>
    </section>
  );
}