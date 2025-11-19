const url = 'http://localhost:3000/usuarios';

function mostrarMensagem(texto, sucesso) {
  const div = document.getElementById('mensagem');
  div.textContent = texto;
  div.className = sucesso ? 'mensagem sucesso' : 'mensagem erro';
}

function carregarLista() {
  fetch(url)
    .then(res => res.json())
    .then(lista => {
      const corpo = document.getElementById('tabelaCorpo');
      corpo.innerHTML = '';
      lista.forEach(usuario => {
        const linha = document.createElement('tr');
        linha.innerHTML = `
          <td>${usuario.nome}</td>
          <td>${usuario.email}</td>
          <td>
            <button onclick="editar(${usuario.id})">Editar</button>
            <button onclick="apagar(${usuario.id})">Apagar</button>
          </td>
        `;
        corpo.appendChild(linha);
      });
    })
    .catch(() => mostrarMensagem('Erro ao carregar lista.', false));
}

document.getElementById('formCadastro').addEventListener('submit', function (e) {
  e.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();

  if (!nome || !email) {
    mostrarMensagem('Preencha todos os campos.', false);
    return;
  }

  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nome, email })
  })
    .then(res => res.json())
    .then(() => {
      mostrarMensagem('Cadastro feito com sucesso!', true);
      document.getElementById('formCadastro').reset();
      carregarLista();
    })
    .catch(() => mostrarMensagem('Erro ao cadastrar.', false));
});

function editar(id) {
  fetch(`${url}/${id}`)
    .then(res => res.json())
    .then(usuario => {
      document.getElementById('nome').value = usuario.nome;
      document.getElementById('email').value = usuario.email;

      const form = document.getElementById('formCadastro');
      form.onsubmit = function (e) {
        e.preventDefault();
        fetch(`${url}/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            nome: document.getElementById('nome').value,
            email: document.getElementById('email').value
          })
        })
          .then(res => res.json())
          .then(() => {
            mostrarMensagem('Atualizado com sucesso!', true);
            form.reset();
            carregarLista();
            form.onsubmit = null;
          })
          .catch(() => mostrarMensagem('Erro ao atualizar.', false));
      };
    });
}

function apagar(id) {
  if (confirm('Tem certeza que deseja apagar?')) {
    fetch(`${url}/${id}`, { method: 'DELETE' })
      .then(() => {
        mostrarMensagem('Apagado com sucesso!', true);
        carregarLista();
      })
      .catch(() => mostrarMensagem('Erro ao apagar.', false));
  }
}

window.onload = carregarLista;