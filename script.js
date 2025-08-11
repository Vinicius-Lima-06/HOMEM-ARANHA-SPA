// TROCAR AS TELAS DA PAGINA/PROJETO SEM ATT A PAGINA EM SI

function navegar(pagina) {
    const telas = document.querySelectorAll('.container-telas > section');
    telas.forEach(tela => tela.classList.remove('ativa')); 
    const ativa = document.getElementById(pagina);
    if (ativa) {
        ativa.classList.add('ativa');
    }
}

navegar('inicio');

const telaInicial = document.querySelector('.tela-inicial');
if (telaInicial) {
    telaInicial.classList.add('show');
}

// TROCAR AS TELAS DA PAGINA/PROJETO SEM ATT A PAGINA EM SI

// JS PARA TROCAR O SPA

function mostrarConteudo(id) {
    const secoes = document.querySelectorAll('.conteudo-sobre');
    secoes.forEach(secao => secao.classList.remove('ativo'));

    const ativa = document.getElementById(id);
    if (ativa) {
        ativa.classList.add('ativo');
    }
}

// JS PARA TROCAR O SPA

// ANIMAÇÃO DE ENTRADA VINDO DO LADO DIREITO

const observador = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observador.unobserve(entry.target);
        }
    });
}, 

{
    threshold: 0.5
});

const elementos = document.querySelectorAll('.hidden');

elementos.forEach((el) => {
    observador.observe(el);
});

// ANIMAÇÃO DE ENTRADA VINDO DO LADO DIREITO