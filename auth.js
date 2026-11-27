const CHAVE_CONTAS = "contas_vetcare";
const CHAVE_USUARIOS = "usuarios";
const CHAVE_SESSAO = "usuarioLogado";

const formCadastro = document.getElementById("cadastro-form");
const formLogin = document.getElementById("login-form");

function lerLista(chave) {
  try {
    const dados = JSON.parse(localStorage.getItem(chave));
    return Array.isArray(dados) ? dados : [];
  } catch (erro) {
    return [];
  }
}

function gravarLista(chave, lista) {
  try {
    localStorage.setItem(chave, JSON.stringify(lista));
    return true;
  } catch (erro) {
    return false;
  }
}

function carregarContas() {
  return lerLista(CHAVE_CONTAS);
}

function salvarContas(contas) {
  return gravarLista(CHAVE_CONTAS, contas);
}

function garantirUsuarioAdmin(conta) {
  const usuarios = lerLista(CHAVE_USUARIOS);
  const emailConta = conta.email.toLowerCase();

  let registro = usuarios.find(function (u) {
    return u.id === conta.usuarioId;
  }) || usuarios.find(function (u) {
    return u.email.toLowerCase() === emailConta;
  });

  if (!registro) {
    registro = {
      id: conta.id,
      data: new Date(conta.id).toISOString(),
      nome: conta.usuario,
      email: conta.email
    };
    usuarios.push(registro);
    gravarLista(CHAVE_USUARIOS, usuarios);
  }

  return registro;
}

if (formCadastro) {
  formCadastro.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const usuario = document.getElementById("usuario").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const senha = document.getElementById("senha").value;
    const msg = document.getElementById("mensagem-cadastro");

    const contas = carregarContas();

    const jaExiste = contas.some(function (c) {
      return (
        c.usuario.toLowerCase() === usuario.toLowerCase() ||
        c.email.toLowerCase() === email.toLowerCase()
      );
    });

    if (jaExiste) {
      msg.textContent = "Este nome de usuário ou e-mail já está cadastrado.";
      msg.className = "mensagem erro";
      return;
    }

    const novaConta = {
      id: Date.now(),
      nome: nome,
      email: email,
      usuario: usuario,
      telefone: telefone,
      senha: senha,
      usuarioId: null
    };

    novaConta.usuarioId = garantirUsuarioAdmin(novaConta).id;
    contas.push(novaConta);

    if (!salvarContas(contas)) {
      msg.textContent = "Não foi possível salvar o cadastro. Verifique se o navegador permite armazenamento local.";
      msg.className = "mensagem erro";
      return;
    }

    window.location.href = "login.html";
  });
}

if (formLogin) {
  formLogin.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const usuarioDigitado = document.getElementById("usuario").value.trim();
    const senhaDigitada = document.getElementById("senha").value;
    const msg = document.getElementById("mensagem-login");

    const contas = carregarContas();

    const contaValida = contas.find(function (c) {
      return (
        c.usuario.toLowerCase() === usuarioDigitado.toLowerCase() &&
        c.senha === senhaDigitada
      );
    });

    if (!contaValida) {
      msg.textContent = "Usuário ou senha incorretos. Verifique os dados ou cadastre-se.";
      msg.className = "mensagem erro";
      return;
    }

    contaValida.usuarioId = garantirUsuarioAdmin(contaValida).id;
    salvarContas(contas);

    const sessao = {
      id: contaValida.id,
      usuarioId: contaValida.usuarioId,
      nome: contaValida.nome,
      usuario: contaValida.usuario,
      email: contaValida.email
    };

    try {
      sessionStorage.setItem(CHAVE_SESSAO, JSON.stringify(sessao));
    } catch (erro) {
      msg.textContent = "Não foi possível iniciar a sessão neste navegador.";
      msg.className = "mensagem erro";
      return;
    }

    window.location.href = "meus-animais.html";
  });
}