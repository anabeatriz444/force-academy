/* ===================================
// Bloco de Funções Globais (Banner, Frases)
// =================================== */
const frases = [
  "Equipamentos modernos, treinos personalizados e uma comunidade pronta para te apoiar.",
  "Comece hoje e veja a diferença.",
  "Aqui você encontra disciplina, energia e motivação todos os dias."
];
const elementoTexto = document.querySelector(".texto");
let indice = 0;

function trocarTexto() {
  if (!elementoTexto) return;
  elementoTexto.classList.remove("animar-texto");
  void elementoTexto.offsetWidth;
  elementoTexto.textContent = frases[indice];
  elementoTexto.classList.add("animar-texto");
  indice = (indice + 1) % frases.length;
}

if (elementoTexto) {
  trocarTexto();
  setInterval(trocarTexto, 2000);
}

//--- Banner Automático ---
const btnAvancar = document.getElementById("btn-avancar");
const btnVoltar = document.getElementById("btn-voltar");
const banner = document.querySelectorAll(".banner");
let bannerAtual = 0;

function esconderBannerSelecionado() {
  const bannerSelecionado = document.querySelector(".mostrar");
  if (bannerSelecionado) {
    bannerSelecionado.classList.remove("mostrar");
  }
}

function mostrarBannerSelecionado() {
  if (banner && banner[bannerAtual]) {
    banner[bannerAtual].classList.add("mostrar");
  }
}

function proximoBanner() {
  if (banner.length === 0) return; // Proteção
  esconderBannerSelecionado();
  bannerAtual = (bannerAtual + 1) % banner.length;
  mostrarBannerSelecionado();
}

function bannerAnterior() {
  if (banner.length === 0) return; // Proteção
  esconderBannerSelecionado();
  bannerAtual = (bannerAtual - 1 + banner.length) % banner.length;
  mostrarBannerSelecionado();
}

if (btnAvancar) {
  btnAvancar.addEventListener("click", proximoBanner);
}
if (btnVoltar) {
  btnVoltar.addEventListener("click", bannerAnterior);
}
if (banner.length > 0) {
  setInterval(proximoBanner, 2000);
}


/* ===================================
// Executa QUANDO o HTML carregar (UMA SÓ VEZ)
// =================================== */
document.addEventListener("DOMContentLoaded", () => {
  
  // --- //carta (Planos) ---
  const cartas = document.querySelectorAll(".carta");
  if (cartas.length > 0) {
    cartas.forEach(carta => {
      carta.addEventListener("click", () => {
        carta.classList.toggle("virada");
      });
    });
  }

  // --- //rodape ---
  const icons = document.querySelectorAll(".social-coluna .icon img");
  if (icons.length > 0) {
    setInterval(() => {
      let random = Math.floor(Math.random() * icons.length);
      icons[random].classList.add("pulse");
      setTimeout(() => {
        icons[random].classList.remove("pulse");
      }, 800);
    }, 2500);
  }

  // --- //matricula// ---
  const formMatricula = document.getElementById("formCadastro");
  if (formMatricula) {
    const etapas = document.querySelectorAll(".etapa");
    const stepsIndicador = document.querySelectorAll(".progresso-stepper .step");
    let etapaAtual = 1;

    function erro(id, msg) {
      const campo = document.getElementById(id);
      if (!campo) return;
      const span = campo.closest(".grupo-formulario").querySelector(".erro");
      if (span) span.textContent = msg;
      campo.classList.add("input-error");
      campo.classList.remove("input-success");
    }

    function limparErro(campo) {
      if (!campo) return;
      const span = campo.closest(".grupo-formulario").querySelector(".erro");
      if (span) span.textContent = "";
      campo.classList.remove("input-error");
      if (campo.value.trim() !== "") {
        campo.classList.add("input-success");
      } else {
        campo.classList.remove("input-success");
      }
    }

    function limparTodosErros() {
      document.querySelectorAll("#formCadastro .erro").forEach(e => e.textContent = "");
      document.querySelectorAll("#formCadastro input, #formCadastro select").forEach(e => {
        e.classList.remove("input-error", "input-success");
      });
    }

    function emailValido(email) {
      return /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(email);
    }

    function validarEtapa(etapa) {
      const camposAtuais = document.querySelector(`[data-etapa="${etapa}"]`);
      if (camposAtuais) {
        camposAtuais.querySelectorAll("input, select").forEach(campo => {
            campo.classList.remove("input-error");
            const erroSpan = campo.closest(".grupo-formulario").querySelector(".erro");
            if (erroSpan) erroSpan.textContent = "";
        });
      }
      
      let valido = true;
      const nome = formMatricula.nome ? formMatricula.nome.value.trim() : "";
      const email = formMatricula.email ? formMatricula.email.value.trim() : "";
      const telefone = formMatricula.telefone ? formMatricula.telefone.value.trim() : "";
      const senha = formMatricula.senha ? formMatricula.senha.value.trim() : "";
      const confirmarSenha = formMatricula.confirmarSenha ? formMatricula.confirmarSenha.value.trim() : "";
      const plano = formMatricula.plano ? formMatricula.plano.value.trim() : "";

      if (etapa === 1) {
        if (nome.length < 5 || !nome.includes(" ")) {
          erro("nome", "Informe seu nome completo (mínimo 5 caracteres).");
          valido = false;
        } else {
          limparErro(formMatricula.nome);
        }
        if (!emailValido(email)) {
          erro("email", "E-mail inválido. Verifique o formato.");
          valido = false;
        } else {
          limparErro(formMatricula.email);
        }
        if (telefone.replace(/\D/g, '').length < 10) { 
          erro("telefone", "Telefone inválido. Ex: (99) 99999-9999");
          valido = false;
        } else {
          limparErro(formMatricula.telefone);
        }
      } else if (etapa === 2) {
        if (senha.length < 8) {
          erro("senha", "A senha deve ter pelo menos 8 caracteres.");
          valido = false;
        } else {
          limparErro(formMatricula.senha);
        }
        if (senha !== confirmarSenha) {
          erro("confirmarSenha", "As senhas não coincidem.");
          valido = false;
        } else if (senha.length > 0) {
          limparErro(formMatricula.confirmarSenha);
        }
      } else if (etapa === 3) {
        if (!plano) {
          erro("plano", "Escolha um plano para iniciar sua jornada.");
          valido = false;
        } else {
          limparErro(formMatricula.plano);
        }
      }
      return valido;
    }

    function navegarPara(proximaEtapa) {
      if (!etapas || etapas.length === 0) return; // Proteção
      if (proximaEtapa < 1 || proximaEtapa > etapas.length) return;
      etapas.forEach(etapa => etapa.classList.remove("active"));
      etapaAtual = proximaEtapa;
      const novaEtapaEl = document.querySelector(`[data-etapa="${etapaAtual}"]`);
      if (novaEtapaEl) novaEtapaEl.classList.add("active");
      
      if (stepsIndicador) {
        stepsIndicador.forEach(step => {
          const stepNum = parseInt(step.getAttribute("data-step"));
          step.classList.remove("active", "completed");
          if (stepNum <= etapaAtual) step.classList.add("active");
          if (stepNum < etapaAtual) step.classList.add("completed");
        });
      }
    }

    document.querySelectorAll(".proximo-passo").forEach(btn => {
      btn.addEventListener("click", () => {
        if (validarEtapa(etapaAtual)) {
          const proxima = parseInt(btn.getAttribute("data-next"));
          navegarPara(proxima);
        }
      });
    });

    document.querySelectorAll(".anterior-passo").forEach(btn => {
      btn.addEventListener("click", () => {
        const anterior = parseInt(btn.getAttribute("data-prev"));
        navegarPara(anterior);
      });
    });

    document.querySelectorAll("#formCadastro input, #formCadastro select").forEach(campo => {
      campo.addEventListener("input", (e) => limparErro(e.target));
      campo.addEventListener("focus", (e) => limparErro(e.target));
    });

    formMatricula.addEventListener("submit", (e) => {
      e.preventDefault();
      if (validarEtapa(etapaAtual) && typeof Swal !== 'undefined') { 
        Swal.fire({
          icon: "success",
          title: "Conta Criada com Sucesso! 🚀",
          html: `<p>Bem-vindo(a) à Elite da Academia Force. Seu acesso foi liberado.</p>
                 <p><strong>Plano Escolhido:</strong> ${formMatricula.plano.options[formMatricula.plano.selectedIndex].text}</p>
                 <hr style="margin: 15px 0; border-color: rgba(255, 255, 255, 0.2);">
                 <p style="font-size: 0.9em;">Você será redirecionado(a) para a área de Pagamento.</p>`,
          confirmButtonText: "Ir para o Pagamento",
          confirmButtonColor: "#3b82f6",
          allowOutsideClick: false,
          background: "#172554",
          color: "#f1f5f9"
        }).then((result) => {
          if (result.isConfirmed) {
            formMatricula.reset();
            limparTodosErros();
            navegarPara(1);
            Swal.fire({
              icon: "info",
              title: "Redirecionando...",
              text: "Indo para a página de Pagamento (Simulação)",
              showConfirmButton: false,
              timer: 1500,
              background: "#172554",
              color: "#f1f5f9"
            });
            // window.location.href = 'pagamento.html';
          }
        });
      } else if (validarEtapa(etapaAtual)) {
        alert("Conta Criada com Sucesso!");
        formMatricula.reset();
        limparTodosErros();
        navegarPara(1);
      }
    });
    navegarPara(1);
  }

  // --- //faq// ---
  const cartoesFaq = document.querySelectorAll('.cartao-faq');
  if (cartoesFaq.length > 0) {
    cartoesFaq.forEach(cartao => {
      const titulo = cartao.querySelector('h3');
      const linkMais = cartao.querySelector('.link-mais');
      const resposta = cartao.querySelector('p');
      if (!titulo || !linkMais || !resposta) return;

      resposta.style.maxHeight = '0';
      resposta.style.overflow = 'hidden';

      const toggleAcordeao = () => {
        if (resposta.style.maxHeight !== '0px') {
          resposta.style.maxHeight = '0';
          linkMais.textContent = 'saiba mais';
          cartao.classList.remove('aberto');
        } else {
          cartoesFaq.forEach(outroCartao => {
            if (outroCartao !== cartao) {
              outroCartao.classList.remove('aberto');
              outroCartao.querySelector('p').style.maxHeight = '0';
              outroCartao.querySelector('.link-mais').textContent = 'saiba mais';
            }
          });
          resposta.style.maxHeight = resposta.scrollHeight + "px";
          linkMais.textContent = 'fechar';
          cartao.classList.add('aberto');
        }
      };
      titulo.addEventListener('click', toggleAcordeao);
      linkMais.addEventListener('click', (e) => {
        e.preventDefault();
        toggleAcordeao();
      });
    });
  }

  // --- //loja// ---
  const cartToggle = document.getElementById("cart-toggle");
  if (cartToggle) {
    const cartSidebar = document.getElementById("cart-sidebar");
    const closeCartBtn = document.getElementById("close-cart");
    const addProductButtons = document.querySelectorAll(".botao-adicionar");
    const cartItemsContainer = document.getElementById("cart-items");
    const cartTotalEl = document.getElementById("cart-total");
    const cartCountEl = document.getElementById("cart-count");
    const checkoutBtn = document.getElementById("checkout-btn");
    const emptyCartMessage = document.getElementById("cart-empty-message");
    const modalOverlay = document.getElementById("modal-overlay");
    const confirmModal = document.getElementById("confirmation-modal");
    const confirmYesBtn = document.getElementById("confirm-yes");
    const confirmNoBtn = document.getElementById("confirm-no");
    
    let cart = JSON.parse(localStorage.getItem('forceAcademyCart')) || [];

    function parsePrice(priceString) {
      if (!priceString) return 0;
      return parseFloat(priceString.replace("R$ ", "").replace(".", "").replace(",", "."));
    }

    function formatPrice(number) {
      return number.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    }
    
    function saveCart() {
        localStorage.setItem('forceAcademyCart', JSON.stringify(cart));
    }

    function renderCart() {
      if (!cartItemsContainer) return;
      cartItemsContainer.innerHTML = "";
      if (cart.length === 0) {
        if (emptyCartMessage) emptyCartMessage.style.display = "block";
        if (checkoutBtn) checkoutBtn.disabled = true;
      } else {
        if (emptyCartMessage) emptyCartMessage.style.display = "none";
        if (checkoutBtn) checkoutBtn.disabled = false;
        cart.forEach((item) => {
          const itemEl = document.createElement("div");
          itemEl.classList.add("cart-item");
          itemEl.dataset.id = item.id;
          itemEl.innerHTML = `
            <img src="${item.imageSrc}" alt="${item.name}">
            <div class="item-details">
              <h3>${item.name}</h3>
              <span class="item-price">${formatPrice(item.price)}</span>
              <input type="number" value="${item.quantity}" min="1" class="quantity-input">
            </div>
            <button class="remove-item" title="Remover item">×</button>`;
          cartItemsContainer.appendChild(itemEl);
        });
      }
      const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
      if (cartTotalEl) cartTotalEl.innerText = formatPrice(total);
      const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
      if (cartCountEl) cartCountEl.innerText = totalItems;
      saveCart();
    }

    function handleAddProduct(event) {
      const button = event.target;
      const productEl = button.closest(".produto");
      if (!productEl) return;
      const h3 = productEl.querySelector("h3");
      const preco = productEl.querySelector(".preco");
      const img = productEl.querySelector("img");
      if (!h3 || !preco || !img) return;
      const id = h3.innerText;
      const name = id;
      const priceString = preco.innerText;
      const price = parsePrice(priceString);
      const imageSrc = img.src;
      const existingItem = cart.find((item) => item.id === id);
      if (existingItem) {
        existingItem.quantity++;
      } else {
        cart.push({ id, name, price, imageSrc, quantity: 1 });
      }
      renderCart();
      if (cartSidebar) cartSidebar.classList.add("open");
    }

    function handleCartInteraction(event) {
      const target = event.target;
      const parentItem = target.closest(".cart-item");
      if (!parentItem) return;
      const id = parentItem.dataset.id;
      if (target.classList.contains("remove-item")) {
        cart = cart.filter((item) => item.id !== id);
      }
      if (target.classList.contains("quantity-input")) {
        const newQuantity = parseInt(target.value);
        const itemInCart = cart.find((item) => item.id === id);
        if (newQuantity > 0) {
          if (itemInCart) itemInCart.quantity = newQuantity;
        } else {
          cart = cart.filter((item) => item.id !== id);
        }
      }
      renderCart();
    }

    function toggleCart() {
      if (cartSidebar) cartSidebar.classList.toggle("open");
    }

    function showModal(modal) {
      if (modalOverlay) modalOverlay.classList.add("show");
      if (modal) modal.classList.add("show");
    }

    function hideModals() {
      if (modalOverlay) modalOverlay.classList.remove("show");
      if (confirmModal) confirmModal.classList.remove("show");
    }

    function handleCheckout() {
      if (cart.length === 0) return;
      showModal(confirmModal);
    }

    function redirectToPayment() {
      const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
      localStorage.setItem('totalCompra', total);
      window.location.href = 'pagamento.html';
    }

    if (cartToggle) cartToggle.addEventListener("click", toggleCart);
    if (closeCartBtn) closeCartBtn.addEventListener("click", toggleCart);
    addProductButtons.forEach(button => button.addEventListener("click", handleAddProduct));
    if (cartItemsContainer) {
      cartItemsContainer.addEventListener("input", handleCartInteraction);
      cartItemsContainer.addEventListener("click", handleCartInteraction);
    }
    if (checkoutBtn) checkoutBtn.addEventListener("click", handleCheckout);
    if (confirmNoBtn) confirmNoBtn.addEventListener("click", hideModals);
    if (confirmYesBtn) confirmYesBtn.addEventListener("click", redirectToPayment);
    if (modalOverlay) modalOverlay.addEventListener("click", hideModals);
    
    renderCart();
  }

  // --- //pagamento// ---
  const formPagamento = document.getElementById("form-pagamento");
  if (formPagamento) {
    const valorTotalEl = document.getElementById("valor-total");
    const conteudoCheckout = document.getElementById("conteudo-checkout");
    const mensagemSucesso = document.getElementById("mensagem-sucesso");
    const tabButtons = document.querySelectorAll(".opcao-btn");
    const tabPanels = document.querySelectorAll(".aba-pagamento");
    const nome = document.getElementById("nome");
    const email = document.getElementById("email");
    const cpf = document.getElementById("cpf");
    const telefone = document.getElementById("telefone");
    const totalCompra = localStorage.getItem("totalCompra");

    if (totalCompra && parseFloat(totalCompra) > 0) {
      const totalFormatado = parseFloat(totalCompra).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      });
      if (valorTotalEl) valorTotalEl.textContent = totalFormatado;
    } else {
      if (valorTotalEl) valorTotalEl.textContent = "R$ 0,00";
      if (conteudoCheckout) {
        conteudoCheckout.innerHTML = "<h1>Ops!</h1><p>Seu carrinho está vazio. Por favor, volte à <a href='loja.html'>loja</a>.</p>";
      }
    }

    tabButtons.forEach(button => {
      button.addEventListener("click", () => {
        const targetAba = button.getAttribute("data-aba");
        tabButtons.forEach(btn => btn.classList.remove("active"));
        tabPanels.forEach(panel => panel.classList.remove("active"));
        button.classList.add("active");
        const abaAtiva = document.getElementById(`aba-${targetAba}`);
        if (abaAtiva) abaAtiva.classList.add("active");
      });
    });

    formPagamento.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validarFormularioPagamento()) {
        alert("Por favor, preencha todos os dados pessoais corretamente.");
        return;
      }
      const btnSubmit = formPagamento.querySelector(".btn-confirmar:not([type='button'])");
      if (btnSubmit) {
        btnSubmit.disabled = true;
        btnSubmit.textContent = "Processando Pagamento...";
      }
      setTimeout(() => {
        localStorage.removeItem("totalCompra");
        localStorage.removeItem("forceAcademyCart");
      if (conteudoCheckout) conteudoCheckout.style.display = "none";
      if (mensagemSucesso) mensagemSucesso.style.display = "block";
      }, 2000);
    });

    function validarFormularioPagamento() {
      let valido = true;
      document.querySelectorAll(".erro-validacao").forEach(span => span.textContent = "");
      if (nome && nome.value.trim().length < 3) {
        mostrarErro(nome, "Nome inválido.");
        valido = false;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        mostrarErro(email, "E-mail inválido.");
        valido = false;
      }
      if (cpf && cpf.value.trim().length < 11) {
        mostrarErro(cpf, "CPF inválido.");
        valido = false;
      }
      if (telefone && telefone.value.trim().length < 10) { 
        mostrarErro(telefone, "Telefone inválido.");
        valido = false;
      }
      return valido;
    }

    function mostrarErro(campo, mensagem) {
      if (campo) {
        const spanErro = campo.parentElement.querySelector(".erro-validacao");
        if (spanErro) spanErro.textContent = mensagem;
      }
    }
  }
  
  // --- //avaliacao// ---
  const formAvaliacao = document.getElementById("formulario-avaliacao");
  if (formAvaliacao) {
    const containerResultados = document.getElementById("container-resultados");
    formAvaliacao.addEventListener("submit", function(evento) {
      evento.preventDefault();
      const nome = document.getElementById("nome").value;
      const opiniao = document.getElementById("opiniao").value;
      const notaSelecionada = document.querySelector('.estrela-radio:checked');
      if (!notaSelecionada) {
        alert("Por favor, selecione uma nota de 1 a 5 estrelas.");
        return;
      }
      const notaValor = parseInt(notaSelecionada.value);
      criarCartaoResultadoAvaliacao(nome, opiniao, notaValor, containerResultados);
      formAvaliacao.reset();
    });
  }
  
  // Função de avaliação (precisa ser única)
  function criarCartaoResultadoAvaliacao(nome, opiniao, nota, container) {
    const novoCartao = document.createElement("div");
    novoCartao.classList.add("cartao-resultado", "cartao-animado");
    const titulo = document.createElement("h4");
    titulo.classList.add("titulo-resultado");
    titulo.textContent = nome;
    const estrelas = document.createElement("p");
    estrelas.classList.add("estrelas-resultado");
    estrelas.textContent = "★".repeat(nota) + "☆".repeat(5 - nota);
    const textoOpiniao = document.createElement("p");
    textoOpiniao.classList.add("opiniao-resultado");
    textoOpiniao.textContent = opiniao;
    novoCartao.appendChild(titulo);
    novoCartao.appendChild(estrelas);
    novoCartao.appendChild(textoOpiniao);
    if (container) {
      container.prepend(novoCartao);
    }
  }

}); // FIM DO DOMCONTENTLOADED PRINCIPAL

/* ===================================
// Funções Globais (Chamadas por 'onclick')
// =================================== */

// --- //videos// ---
function alternarMenuLateral() {
  const menuLateral = document.getElementById('menu-lateral');
  const conteudoPrincipal = document.getElementById('conteudo-principal');
  if (!menuLateral || !conteudoPrincipal) return;
  menuLateral.classList.toggle('oculto');
  if (window.innerWidth > 768) {
    conteudoPrincipal.classList.toggle('expandido');
  } else {
    menuLateral.classList.toggle('visivel');
  }
}

function ajustarLayout() {
  const menuLateral = document.getElementById('menu-lateral');
  const conteudoPrincipal = document.getElementById('conteudo-principal');
  if (!menuLateral || !conteudoPrincipal) return;
  if (window.innerWidth > 768) {
    menuLateral.classList.remove('oculto', 'visivel');
    conteudoPrincipal.classList.remove('expandido');
  } else {
    menuLateral.classList.add('oculto');
    menuLateral.classList.remove('visivel');
    conteudoPrincipal.classList.add('expandido');
  }
}
// Listeners globais para a página de vídeos
window.addEventListener('load', ajustarLayout);
window.addEventListener('resize', ajustarLayout);

/* =====================================================
== INÍCIO DAS FUNÇÕES CORRIGIDAS (LOCALIZAÇÃO) ==
=====================================================
*/
// Estas funções são GLOBAIS, por isso o 'onclick' do HTML consegue achá-las.

// Constantes com os links corretos
const ENDERECO_ACADEMIA = "Rua Anardino De Paula Cândido, 80 - Santo Antônio, Cachoeira de Minas - MG, 37545-000";
const GOOGLE_MAPS_LINK = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7333.77270305146!2d-45.8527705!3d-22.3634675!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cb976ce6ce37d7%3A0xc365c077236f16f7!2sEscola%20Estadual%20C%C3%B4nego%20Jos%C3%A9%20Eug%C3%AAnio%20De%20Faria!5e0!3m2!1spt-BR!2sbr!4v1730432900000!5m2!1spt-BR!2sbr";
const INSTAGRAM_LINK = "https://www.instagram.com/forceacademy_/";

/**
 * FUNÇÃO 1: Copia o endereço para a área de transferência.
 */
function copiarEndereco() {
  // A API Clipboard é mais moderna e segura
  navigator.clipboard.writeText(ENDERECO_ACADEMIA).then(() => {
    // Feedback para o usuário
    alert("Endereço copiado para a área de transferência!");
  }).catch(err => {
    console.error("Falha ao copiar: ", err);
    alert("Não foi possível copiar o endereço. Seu navegador pode não ter permissão.");
  });
}

/**
 * FUNÇÃO 2: Abrir Google Maps (CORRIGIDA)
 * Abre o link exato que você forneceu.
 */
function abrirRota() {
  window.open(GOOGLE_MAPS_LINK, "_blank");
}

/**
 * FUNÇÃO 3: Abrir Waze (CORRIGIDA)
 * Gera um link de rota do Waze usando o endereço.
 */
function abrirWaze() {
  // encodeURIComponent formata o endereço para ser usado em uma URL
  const url = `https://waze.com/ul?q=${encodeURIComponent(ENDERECO_ACADEMIA)}&navigate=yes`;
  window.open(url, "_blank");
}

/**
 * FUNÇÃO 4: Abrir Instagram (CORRIGIDA)
 * Abre o link exato que você forneceu.
 */
function abrirInstagram() {
  window.open(INSTAGRAM_LINK, "_blank");
}
/* =====================================================
== FIM DAS FUNÇÕES CORRIGIDAS ==
=====================================================
*/