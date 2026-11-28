import { useEffect, useState } from 'react';

export default function Admin() {
  const [nome, setNome] = useState('');
  const [escola, setEscola] = useState('');
  const [turma, setTurma] = useState('');
  const [sobre, setSobre] = useState('');
  const [mensagem, setMensagem] = useState('');

  useEffect(function () {
    fetch('/api/perfil')
      .then(function (resposta) {
        return resposta.json();
      })
      .then(function (dados) {
        setNome(dados.nome);
        setEscola(dados.escola);
        setTurma(dados.turma);
        setSobre(dados.sobre);
      });
  }, []);

  function salvar(e) {
    e.preventDefault();

    fetch('/api/perfil', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome: nome, escola: escola, turma: turma, sobre: sobre }),
    }).then(function (resposta) {
      if (resposta.ok) {
        setMensagem('Perfil salvo!');
      } else {
        setMensagem('Erro ao salvar');
      }
    });
  }

  return (
    <section>
      <h1>Editar perfil</h1>

      {mensagem && <p className="aviso">{mensagem}</p>}

      <form className="formulario" onSubmit={salvar}>
        <label>
          Nome
          <input value={nome} onChange={function (e) { setNome(e.target.value); }} />
        </label>

        <label>
          Escola
          <input value={escola} onChange={function (e) { setEscola(e.target.value); }} />
        </label>

        <label>
          Turma / Série
          <input value={turma} onChange={function (e) { setTurma(e.target.value); }} />
        </label>

        <label>
          Sobre mim
          <textarea
            rows="5"
            value={sobre}
            onChange={function (e) { setSobre(e.target.value); }}
          />
        </label>

        <button type="submit">Salvar perfil</button>
      </form>
    </section>
  );
}