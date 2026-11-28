import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AREAS } from '../dados/categorias';

export default function Inicio() {
  const [perfil, setPerfil] = useState(null);

  useEffect(function () {
    fetch('/api/perfil')
      .then(function (resposta) {
        return resposta.json();
      })
      .then(function (dados) {
        setPerfil(dados);
      });
  }, []);

  return (
    <section>
      {perfil && (
        <div className="apresentacao">
          <h1>{perfil.nome}</h1>
          <p className="detalhe">{perfil.escola}</p>
          <p className="detalhe">{perfil.turma}</p>
          <p className="intro">{perfil.sobre}</p>
        </div>
      )}

      <h2>Áreas de conhecimento</h2>
      <div className="grade">
        {AREAS.map(function (area) {
          return (
            <Link key={area.slug} to={'/area/' + area.slug} className="bloco-area">
              {area.nome}
            </Link>
          );
        })}
      </div>
    </section>
  );
}