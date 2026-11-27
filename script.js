const CHAVE = "usuarios";

const form = document.getElementById("form-usuario");
const campoNome = document.getElementById("nome-usuario");
const campoEmail = document.getElementById("email-usuario");
const btnLimpar = document.getElementById("btn-limpar");
const campoPesquisa = document.getElementById("pesquisa");
const btnPesquisar = document.getElementById("btn-pesquisar");
const btnExcluirTodos = document.getElementById("btn-excluir-todos");
const lista = document.getElementById("lista-usuarios");
const mensagem = document.getElementById("mensagem");
const totalUsuarios = document.getElementById("total-usuarios");
const totalHoje = document.getElementById("total-hoje");
const totalSemana = document.getElementById("total-semana");
const campoTutorAnimal = document.getElementById("tutor-animal");

function carregarUsuarios() {
  try {
    const dados = JSON.parse(localStorage.getItem(CHAVE));
    return Array.isArray(dados) ? dados : [];
  } catch (erro) {
    return [];
  }
}

function salvarUsuarios(usuarios) {
  localStorage.setItem(CHAVE, JSON.stringify(usuarios));
}

function formatarData(iso) {
  return new Date(iso).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function mostrarMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = "mensagem " + (tipo || "");
}

function mesmoDia(a, b) {
  return a.toDateString() === b.toDateString();
}

function atualizarResumo(usuarios) {
  const agora = new Date();
  const seteDias = 7 * 24 * 60 * 60 * 1000;

  totalUsuarios.textContent = usuarios.length;
  totalHoje.textContent = usuarios.filter(function (u) {
    return mesmoDia(new Date(u.data), agora);
  }).length;
  totalSemana.textContent = usuarios.filter(function (u) {
    return agora - new Date(u.data) <= seteDias;
  }).length;
}

function criarItem(usuario) {
  const li = document.createElement("li");

  const data = document.createElement("span");
  data.className = "item-data";
  data.textContent = "" + formatarData(usuario.data);

  const nome = document.createElement("span");
  nome.className = "item-nome";
  nome.textContent = usuario.nome;

  const email = document.createElement("span");
  email.className = "item-email";
  email.textContent = usuario.email;

  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "btn-perigo btn-pequeno";
  botao.textContent = " Excluir";
  botao.setAttribute("aria-label", "Excluir usuário " + usuario.nome);
  botao.addEventListener("click", function () {
    excluirUsuario(usuario.id);
  });

  li.append(data, nome, email, botao);
  return li;
}

function renderizarLista() {
  const usuarios = carregarUsuarios();
  const termo = campoPesquisa.value.trim().toLowerCase();

  const filtrados = usuarios.filter(function (u) {
    return (
      u.nome.toLowerCase().includes(termo) ||
      u.email.toLowerCase().includes(termo)
    );
  });

  lista.innerHTML = "";

  if (filtrados.length === 0) {
    const vazio = document.createElement("li");
    vazio.className = "lista-vazia";
    vazio.textContent = usuarios.length === 0
      ? "🐾 Nenhum usuário cadastrado ainda. Preencha o formulário acima para cadastrar o primeiro."
      : "🔎 Nenhum usuário encontrado para a pesquisa.";
    lista.appendChild(vazio);
  } else {
    filtrados.forEach(function (u) {
      lista.appendChild(criarItem(u));
    });
  }

  atualizarResumo(usuarios);
  atualizarSelectTutores();
}

function incluirUsuario(evento) {
  evento.preventDefault();

  const nome = campoNome.value.trim();
  const email = campoEmail.value.trim();

  if (nome === "" || email === "") {
    mostrarMensagem("Preencha o nome de usuário e o e-mail.", "erro");
    return;
  }

  const usuarios = carregarUsuarios();

  const emailJaExiste = usuarios.some(function (u) {
    return u.email.toLowerCase() === email.toLowerCase();
  });
  if (emailJaExiste) {
    mostrarMensagem("Já existe um usuário cadastrado com esse e-mail.", "erro");
    return;
  }

  usuarios.push({
    id: Date.now(),
    data: new Date().toISOString(),
    nome: nome,
    email: email
  });
  salvarUsuarios(usuarios);

  form.reset();
  campoPesquisa.value = "";
  renderizarLista();
  mostrarMensagem("Usuário cadastrado com sucesso!", "ok");
  campoNome.focus();
}

function excluirUsuario(id) {
  const usuarios = carregarUsuarios().filter(function (u) {
    return u.id !== id;
  });
  salvarUsuarios(usuarios);

  const animaisRestantes = carregarAnimais().filter(function (a) {
    return a.tutorId !== id;
  });
  salvarAnimais(animaisRestantes);

  renderizarLista();
  renderizarAnimais();
  mostrarMensagem("Usuário e seus animais vinculados foram excluídos.", "ok");
}

function excluirTodos() {
  if (carregarUsuarios().length === 0) {
    mostrarMensagem("Não há usuários para excluir.", "erro");
    return;
  }
  if (!confirm("Deseja realmente excluir TODOS os usuários e os animais vinculados?")) {
    return;
  }
  localStorage.removeItem(CHAVE);
  localStorage.removeItem(CHAVE_ANIMAIS);
  campoPesquisa.value = "";
  renderizarLista();
  renderizarAnimais();
  mostrarMensagem("Todos os usuários e animais vinculados foram excluídos.", "ok");
}

function pesquisar() {
  renderizarLista();
}

function aoLimpar() {
  mostrarMensagem("", "");
  campoNome.focus();
}

form.addEventListener("submit", incluirUsuario);
btnLimpar.addEventListener("click", aoLimpar);
btnExcluirTodos.addEventListener("click", excluirTodos);
btnPesquisar.addEventListener("click", pesquisar);
campoPesquisa.addEventListener("input", renderizarLista);
campoPesquisa.addEventListener("keydown", function (evento) {
  if (evento.key === "Enter") {
    evento.preventDefault();
    pesquisar();
  }
});

renderizarLista();

const CHAVE_ANIMAIS = "animais";

const formAnimal = document.getElementById("form-animal");
const campoNomeAnimal = document.getElementById("nome-animal");
const campoTipoAnimal = document.getElementById("tipo-animal");
const campoEspecieAnimal = document.getElementById("especie-animal");
const campoRacaAnimal = document.getElementById("raca-animal");
const campoPorteAnimal = document.getElementById("porte-animal");
const campoIdadeAnimal = document.getElementById("idade-animal");
const campoProblemaAnimal = document.getElementById("problema-animal");
const btnLimparAnimal = document.getElementById("btn-limpar-animal");
const campoPesquisaAnimal = document.getElementById("pesquisa-animal");
const btnPesquisarAnimal = document.getElementById("btn-pesquisar-animal");
const btnExcluirTodosAnimais = document.getElementById("btn-excluir-todos-animais");
const listaAnimais = document.getElementById("lista-animais");
const mensagemAnimal = document.getElementById("mensagem-animal");

function carregarAnimais() {
  try {
    const dados = JSON.parse(localStorage.getItem(CHAVE_ANIMAIS));
    return Array.isArray(dados) ? dados : [];
  } catch (erro) {
    return [];
  }
}

function salvarAnimais(animais) {
  localStorage.setItem(CHAVE_ANIMAIS, JSON.stringify(animais));
}

function mostrarMensagemAnimal(texto, tipo) {
  mensagemAnimal.textContent = texto;
  mensagemAnimal.className = "mensagem " + (tipo || "");
}

function criarItemAnimal(animal) {
  const li = document.createElement("li");

  const data = document.createElement("span");
  data.className = "item-data";
  data.textContent = " " + formatarData(animal.data);

  const infoPrincipal = document.createElement("span");
  infoPrincipal.className = "item-nome";
  infoPrincipal.textContent = `${animal.nome} (${animal.especie} - ${animal.raca}) • Tutor: ${animal.tutorNome}`;

  const detalhes = document.createElement("span");
  detalhes.className = "item-email";
  detalhes.textContent = `${animal.tipo} | Porte: ${animal.porte} | Idade: ${animal.idade} — Problema: ${animal.problema}`;

  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "btn-perigo btn-pequeno";
  botao.textContent = "Excluir";
  botao.setAttribute("aria-label", "Excluir animal " + animal.nome);
  botao.addEventListener("click", function () {
    excluirAnimal(animal.id);
  });

  li.append(data, infoPrincipal, detalhes, botao);
  return li;
}

function renderizarAnimais() {
  const animais = carregarAnimais();
  const termo = campoPesquisaAnimal.value.trim().toLowerCase();

  const filtrados = animais.filter(function (a) {
    return (a.nome.toLowerCase().includes(termo) || 
    (a.tutorNome && a.tutorNome.toLowerCase().includes(termo))
    );
  });

  listaAnimais.innerHTML = "";

  if (filtrados.length === 0) {
    const vazio = document.createElement("li");
    vazio.className = "lista-vazia";
    vazio.textContent = animais.length === 0
      ? "Nenhum animal cadastrado ainda. Preencha o formulário acima para cadastrar o primeiro."
      : "Nenhum animal encontrado para a pesquisa.";
    listaAnimais.appendChild(vazio);
  } else {
    filtrados.forEach(function (a) {
      listaAnimais.appendChild(criarItemAnimal(a));
    });
  }
}

function incluirAnimal(evento) {
  evento.preventDefault();

  const tutorId = Number(campoTutorAnimal.value);
  const usuarios = carregarUsuarios();
  const tutorEncontrado = usuarios.find(function (u) {
    return u.id === tutorId;
  });

  if (!tutorEncontrado) {
    mostrarMensagemAnimal("Selecione um tutor válido para o animal.", "erro");
    return;
  }

  const novoAnimal = {
    id: Date.now(),
    data: new Date().toISOString(),
    tutorId: tutorEncontrado.id,
    tutorNome: tutorEncontrado.nome,
    nome: campoNomeAnimal.value.trim(),
    tipo: campoTipoAnimal.value,
    especie: campoEspecieAnimal.value.trim(),
    raca: campoRacaAnimal.value.trim(),
    porte: campoPorteAnimal.value,
    idade: campoIdadeAnimal.value.trim(),
    problema: campoProblemaAnimal.value.trim()
  };

  if (!novoAnimal.nome || !novoAnimal.tipo || !novoAnimal.especie || !novoAnimal.raca || !novoAnimal.porte || !novoAnimal.idade || !novoAnimal.problema) {
    mostrarMensagemAnimal("Preencha todos os campos do animal.", "erro");
    return;
  }

  const animais = carregarAnimais();
  animais.push(novoAnimal);
  salvarAnimais(animais);

  formAnimal.reset();
  campoPesquisaAnimal.value = "";
  renderizarAnimais();
  mostrarMensagemAnimal("Animal cadastrado e vinculado ao tutor com sucesso!", "ok");
  campoNomeAnimal.focus();
}

function excluirAnimal(id) {
  const animais = carregarAnimais().filter(function (a) {
    return a.id !== id;
  });
  salvarAnimais(animais);
  renderizarAnimais();
  mostrarMensagemAnimal("Animal excluído.", "ok");
}

function excluirTodosAnimais() {
  if (carregarAnimais().length === 0) {
    mostrarMensagemAnimal("Não há animais para excluir.", "erro");
    return;
  }
  if (!confirm("Deseja realmente excluir TODOS os animais?")) {
    return;
  }
  localStorage.removeItem(CHAVE_ANIMAIS);
  campoPesquisaAnimal.value = "";
  renderizarAnimais();
  mostrarMensagemAnimal("Todos os animais foram excluídos.", "ok");
}

formAnimal.addEventListener("submit", incluirAnimal);
btnLimparAnimal.addEventListener("click", function () {
  mostrarMensagemAnimal("", "");
  campoNomeAnimal.focus();
});
btnExcluirTodosAnimais.addEventListener("click", excluirTodosAnimais);
btnPesquisarAnimal.addEventListener("click", renderizarAnimais);
campoPesquisaAnimal.addEventListener("input", renderizarAnimais);

renderizarAnimais();

function atualizarSelectTutores() {
  const usuarios = carregarUsuarios();
  const valorAtual = campoTutorAnimal.value;

  campoTutorAnimal.innerHTML = '<option value="">Selecione o tutor cadastrado...</option>';

  usuarios.forEach(function (u) {
    const option = document.createElement("option");
    option.value = u.id;
    option.textContent = `${u.nome} (${u.email})`;
    campoTutorAnimal.appendChild(option);
  });

  campoTutorAnimal.value = valorAtual;
}