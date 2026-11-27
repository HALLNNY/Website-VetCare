const CHAVE_ANIMAIS = "animais";

function lerSessao() {
  try {
    return JSON.parse(sessionStorage.getItem(CHAVE_SESSAO));
  } catch (erro) {
    return null;
  }
}

function encerrarSessao() {
  try {
    sessionStorage.removeItem(CHAVE_SESSAO);
  } catch (erro) {
  }
  window.location.replace("login.html");
}

function iniciarPagina(sessao) {
  const conta = carregarContas().find(function (c) {
    return c.id === sessao.id;
  });

  if (!conta) {
    encerrarSessao();
    return;
  }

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
  const nomeLogado = document.getElementById("nome-logado");
  const btnSair = document.getElementById("btn-sair");

  function obterTutor() {
    const registro = garantirUsuarioAdmin(conta);
    if (conta.usuarioId !== registro.id) {
      conta.usuarioId = registro.id;
      const contas = carregarContas();
      const contaSalva = contas.find(function (c) {
        return c.id === conta.id;
      });
      if (contaSalva) {
        contaSalva.usuarioId = registro.id;
        salvarContas(contas);
      }
    }
    return registro;
  }

  function carregarAnimais() {
    return lerLista(CHAVE_ANIMAIS);
  }

  function salvarAnimais(animais) {
    return gravarLista(CHAVE_ANIMAIS, animais);
  }

  function meusAnimais() {
    return carregarAnimais().filter(function (a) {
      return a.tutorId === conta.usuarioId;
    });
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

  function mostrarMensagemAnimal(texto, tipo) {
    mensagemAnimal.textContent = texto;
    mensagemAnimal.className = "mensagem " + (tipo || "");
  }

  function criarItemAnimal(animal) {
    const li = document.createElement("li");

    const data = document.createElement("span");
    data.className = "item-data";
    data.textContent = formatarData(animal.data);

    const infoPrincipal = document.createElement("span");
    infoPrincipal.className = "item-nome";
    infoPrincipal.textContent = `${animal.nome} (${animal.especie} - ${animal.raca})`;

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
    const animais = meusAnimais();
    const termo = campoPesquisaAnimal.value.trim().toLowerCase();

    const filtrados = animais.filter(function (a) {
      return a.nome.toLowerCase().includes(termo);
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

    const tutor = obterTutor();

    const novoAnimal = {
      id: Date.now(),
      data: new Date().toISOString(),
      tutorId: tutor.id,
      tutorNome: tutor.nome,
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

    if (!salvarAnimais(animais)) {
      mostrarMensagemAnimal("Não foi possível salvar. Verifique se o navegador permite armazenamento local.", "erro");
      return;
    }

    formAnimal.reset();
    campoPesquisaAnimal.value = "";
    renderizarAnimais();
    mostrarMensagemAnimal("Animal cadastrado com sucesso!", "ok");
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
    if (meusAnimais().length === 0) {
      mostrarMensagemAnimal("Não há animais para excluir.", "erro");
      return;
    }
    if (!confirm("Deseja realmente excluir TODOS os seus animais?")) {
      return;
    }
    const restantes = carregarAnimais().filter(function (a) {
      return a.tutorId !== conta.usuarioId;
    });
    salvarAnimais(restantes);
    campoPesquisaAnimal.value = "";
    renderizarAnimais();
    mostrarMensagemAnimal("Todos os seus animais foram excluídos.", "ok");
  }

  nomeLogado.textContent = "Olá, " + conta.nome + ".";
  obterTutor();

  formAnimal.addEventListener("submit", incluirAnimal);
  btnLimparAnimal.addEventListener("click", function () {
    mostrarMensagemAnimal("", "");
    campoNomeAnimal.focus();
  });
  btnExcluirTodosAnimais.addEventListener("click", excluirTodosAnimais);
  btnPesquisarAnimal.addEventListener("click", renderizarAnimais);
  campoPesquisaAnimal.addEventListener("input", renderizarAnimais);
  btnSair.addEventListener("click", encerrarSessao);

  renderizarAnimais();
}

const sessaoAtual = lerSessao();

if (sessaoAtual) {
  iniciarPagina(sessaoAtual);
} else {
  window.location.replace("login.html");
}