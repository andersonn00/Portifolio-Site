import { useState } from 'react';
import { nomeDoTipo } from '../dados/categorias';

export default function FormularioItem({ area, tipo, item, aoSalvar, aoCancelar }) {
  const [erro, setErro] = useState('');

  const editando = item !== null;
  const titulo = editando ? item.titulo : '';
  const descricao = editando ? item.descricao : '';
  const link = editando ? item.link : '';
  const codigo = editando ? item.codigo : '';

  function enviar(e) {
    e.preventDefault();

    const dados = new FormData(e.target);

    let url = '/api/itens';
    let metodo = 'POST';
    if (editando) {
      url = '/api/itens/' + item.id;
      metodo = 'PUT';
    }

    fetch(url, { method: metodo, body: dados }).then(function (resposta) {
      if (resposta.ok) {
        setErro('');
        aoSalvar();
      } else {
        setErro('Não foi possível salvar');
      }
    });
  }

  return (
    <form className="formulario" onSubmit={enviar}>
      <h3>{editando ? 'Editando item' : 'Novo item'} · {nomeDoTipo(tipo)}</h3>

      <input type="hidden" name="area" value={area} />
      <input type="hidden" name="tipo" value={tipo} />

      <label>
        Título
        <input name="titulo" required defaultValue={titulo} />
      </label>

      <label>
        Descrição
        <textarea name="descricao" rows="4" defaultValue={descricao} />
      </label>

      {tipo === 'codigo' && (
        <label>
          Código
          <textarea name="codigo" rows="8" defaultValue={codigo} />
        </label>
      )}

      <label>
        {editando ? 'Trocar arquivo (deixe vazio para manter)' : 'Arquivo (opcional)'}
        <input type="file" name="arquivo" />
      </label>

      <div className="acoes">
        <button type="submit">{editando ? 'Salvar alterações' : 'Publicar'}</button>
        <button type="button" className="botao-cancelar" onClick={aoCancelar}>
          Cancelar
        </button>
      </div>

      {erro && <p>{erro}</p>}
    </form>
  );
}