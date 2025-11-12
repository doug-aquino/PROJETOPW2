const palavrasDoJogo = {
    1: [
        { word: "BOLA", image: "IMAGES/bola.jpg" },
        { word: "CASA", image: "IMAGES/casa.jpg" },
        { word: "GATO", image: "IMAGES/gato.png" },
        { word: "SAPO", image: "IMAGES/sapo.png" },
        { word: "PATO", image: "IMAGES/pato.png" }
    ],

    2: [
        { word: "PEIXE", image: "IMAGES/peixe.png" },
        { word: "LIVRO", image: "IMAGES/livro.png" },
        { word: "TIGRE", image: "IMAGES/tigre.png" },
        { word: "VERDE", image: "IMAGES/verde.png" },
        { word: "SOLAR", image: "IMAGES/solar.png" }
    ],

    3: [
        { word: "CAVALO", image: "IMAGES/cavalo.png" },
        { word: "JANELA", image: "IMAGES/janela.png" },
        { word: "BANANA", image: "IMAGES/banana.png" },
        { word: "ESCOLA", image: "IMAGES/escola.jpg" }
    ]
};

let nivelAtual = 1;
let dadosPalavraAtual;
let respostaCorreta;
let palavrasAcertadasPorNivel; 

const telaInicial = document.getElementById('home-screen');
const telaJogo = document.getElementById('game-screen');

const modalSucesso = document.getElementById('sucess-modal');
const telaFinal = document.getElementById('tela-final'); 

const botaoComecar = document.getElementById('start-button');
const botaoVerificar = document.getElementById('check-button');
const imagemJogo = document.getElementById('game-image');
const containerPalavra = document.getElementById('word-container');
const mostradorNivel = document.getElementById('level-display');
const botaoRecomecar = document.getElementById('botao-recomecar');
const botaoProximoNivel = document.getElementById('next-level-button');
const botaoProximaPalavra = document.getElementById('next-word-button');
const mensagemFeedback = document.getElementById('feedback-message');

botaoComecar.addEventListener('click', comecarJogo);
botaoVerificar.addEventListener('click', verificarResposta);
botaoProximoNivel.addEventListener('click', carregarProximoNivel);
botaoProximaPalavra.addEventListener('click', carregarProximaPalavra);
botaoRecomecar.addEventListener('click', comecarJogo);

function comecarJogo(){
    telaInicial.classList.remove('active');
    telaFinal.classList.remove('active');
    telaJogo.classList.add('active')
    nivelAtual = 1

    palavrasAcertadasPorNivel = {
        1: new Set(),
        2: new Set(),
        3: new Set()
    }

    carregarDadosNivel()

}

function carregarDadosNivel(){
    mensagemFeedback.textContent =''
    mensagemFeedback.className = ''
    botaoVerificar.disabled = false

    mostradorNivel.textContent = nivelAtual;

    const palavrasNivel = palavrasDoJogo[nivelAtual]
    const palavrasJaAcertadas = palavrasAcertadasPorNivel[nivelAtual]
    const palavrasDisponiveis = palavrasNivel.filter(palavrasObj => {
        return !palavrasJaAcertadas.has(palavrasObj.word)
    })

    if(palavrasDisponiveis.length > 0){
        dadosPalavraAtual = palavrasDisponiveis[Math.floor(Math.random()* palavrasDisponiveis.length)]
        respostaCorreta = dadosPalavraAtual.word.toUpperCase();
        imagemJogo.src = dadosPalavraAtual.image
        criarInputPalavra()
    } else {
        if(nivelAtual === 3){
            mostrarTelaFinal()
        } else{
            carregarProximoNivel()
        }
    }

}

function criarInputPalavra(){
    containerPalavra.innerHTML = ''
    const palavra = respostaCorreta
    const letras = palavra.split ('')

    let quantidadeFaltando = 0;
    if( nivelAtual === 1) quantidadeFaltando = 1 
    else if (nivelAtual === 2) quantidadeFaltando = 2
    else if (nivelAtual === 3) quantidadeFaltando = 3

    let indicesEsconder = new Set();
    while(indicesEsconder.size < quantidadeFaltando){
        const indiceAleatorio = Math.floor(Math.random()* palavra.length)
        indicesEsconder.add(indiceAleatorio)
    }

    letras.forEach((letra, indice) => {
        const campo = document.createElement('input')
        campo.type = 'text'
        campo.maxLength = 1
        campo.classList.add('letter-input')
        campo.dataset.index = indice

        if(indicesEsconder.has(indice)){
            campo.value = ''
            campo.disabled = false
        } else {
            campo.value = letra
            campo.disabled = true
        }

        campo.addEventListener('input' , tratarInput)
        campo.addEventListener('keydown', tratarBackspace)
        containerPalavra.appendChild(campo)
    })

    const primeiroInputVazio = containerPalavra.querySelector('input:not([disabled])')

    if (primeiroInputVazio){
        primeiroInputVazio.focus()
    }
}

function verificarResposta(){
    const campos = containerPalavra.querySelectorAll('.letter-input')
    let respostaUsuario = ''
    campos.forEach(campo => {
        respostaUsuario += campo.value
    })

    respostaUsuario = respostaUsuario.toUpperCase();

    if(respostaUsuario === respostaCorreta){
        mensagemFeedback.textContent ='PARABÉNS, VOCÊ ACERTOU!!!'
        mensagemFeedback.className = 'correct'
        botaoVerificar.disabled = true
        palavrasAcertadasPorNivel[nivelAtual].add(respostaCorreta);
        setTimeout(mostrarModalSucesso, 1000);
    } else{
        mensagemFeedback.textContent = 'OPS! TENTE NOVAMENTE'
        mensagemFeedback.className = 'incorrect'
    }
}

function mostrarModalSucesso(){
    const totalPalavrasNivel = palavrasDoJogo[nivelAtual].length
    const totalAcertadasNivel = palavrasAcertadasPorNivel[nivelAtual].size
    const nivelCompleto = totalPalavrasNivel === totalAcertadasNivel

    if(nivelCompleto){
        if(nivelAtual === 3){
            mostrarTelaFinal();
        } else{
            botaoProximaPalavra.style.display = 'none'
            botaoProximoNivel.style.display = 'inline-block'
            modalSucesso.style.display = 'flex'
        }
    } else{
        botaoProximaPalavra.style.display = 'inline-block'
        const temProximoNivel = palavrasDoJogo[nivelAtual + 1] !== undefined

        if(temProximoNivel){
            botaoProximoNivel.style.display = 'inline-block'
        } else{
            botaoProximoNivel.style.display = 'none'
        }
        modalSucesso.style.display = 'flex'
    }

}

function esconderModalSucesso(){
    modalSucesso.style.display = 'none'
}

function mostrarTelaFinal(){
    telaJogo.classList.remove('active')
    modalSucesso.style.display = 'none'
    telaFinal.classList.add('active')
}

function carregarProximaPalavra(){
    esconderModalSucesso();
    carregarDadosNivel();
}

function carregarProximoNivel(){
    esconderModalSucesso();

    if(palavrasDoJogo[nivelAtual + 1]){
        nivelAtual++
        carregarDadosNivel()
    }
}


function tratarInput(e){
    const campoAtual = e.target
    campoAtual.value = campoAtual.value.toUpperCase()
    const proximoCampo = campoAtual.nextElementSibling

    if(campoAtual.value.length === 1 && proximoCampo){
        let proximoFoco = proximoCampo
        while(proximoFoco && proximoFoco.disabled){
            proximoFoco = proximoFoco.nextElementSibling
        }
        if(proximoFoco){
            proximoFoco.focus()
        }
    }
}

function tratarBackspace(e){
    if(e.key === 'Backspace'){
        const campoAtual = e.target
        const campoAnterior = campoAtual.previousElementSibling

        if(campoAtual.value.length === 0 && campoAnterior){
            let focoAnterior = campoAnterior
            while(focoAnterior && focoAnterior.disabled){
                focoAnterior = focoAnterior.previousElementSibling
            }
            if(focoAnterior){
                focoAnterior.focus()
            }
        }
    }
}
