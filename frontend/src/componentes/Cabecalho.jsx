import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AREAS } from '../dados/categorias';

export default function Cabecalho() {
  const [nome, setNome] = useState('Meu Portfólio');

  useEffect(function () {
    fetch('/api/perfil')
      .then(function (resposta) {
        return resposta.json();
      })
      .then(function (perfil) {
        if (perfil.nome) {
          setNome(perfil.nome);
        }
      });
  }, []);

  return (
    <header className="cabecalho">
      <Link to="/" className="logo">{nome}</Link>
      <nav>
        {AREAS.map(function (area) {
          return (
            <NavLink key={area.slug} to={'/area/' + area.slug}>
              {area.nome}
            </NavLink>
          );
        })}
        <NavLink to="/admin">Editar perfil</NavLink>
      </nav>
    </header>
  );
}