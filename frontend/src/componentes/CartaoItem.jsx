import { nomeDoTipo } from '../dados/categorias';

export default function CartaoItem({ item, aoApagar, aoEditar }) {
  let urlArquivo = '';
  if (item.arquivo) {
    urlArquivo = '/uploads/' + item.arquivo;
  }

  return (
    <article className="cartao">
      {item.tipo === 'foto' && urlArquivo && (
        <img src={urlArquivo} alt={item.titulo} />
      )}
      {item.tipo === 'video' && urlArquivo && (
        <video src={urlArquivo} controls />
      )}

      <span className="etiqueta">{nomeDoTipo(item.tipo)}</span>
      <h3>{item.titulo}</h3>
      <p>{item.descricao}</p>

      {item.codigo && <pre>{item.codigo}</pre>}

      <div className="links">
        {item.link && (
          <a href={item.link} target="_blank" rel="noreferrer">Abrir link</a>
        )}
        {urlArquivo && item.tipo !== 'foto' && item.tipo !== 'video' && (
          <a href={urlArquivo} target="_blank" rel="noreferrer">Baixar arquivo</a>
        )}
      </div>

      
      {(aoEditar || aoApagar) && (
        <div className="acoes">
          {aoEditar && (
            <button className="botao-editar" onClick={function () { aoEditar(item); }}>
              Editar
            </button>
          )}
          {aoApagar && (
            <button className="botao-apagar" onClick={function () { aoApagar(item.id); }}>
              Apagar
            </button>
          )}
        </div>
      )}
    </article>
  );
}