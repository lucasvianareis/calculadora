let display = document.getElementById('display');
let expressao = '';
let ultimoValor = '';

function adicionarNumero(numero) {
    if (expressao === '' && display.textContent === '0') {
        expressao = numero;
    } else if (display.textContent === '0' && expressao === '') {
        expressao = numero;
    } else {
        expressao += numero;
    }
    atualizarDisplay();
}

function adicionarOperador(operador) {
    if (expressao === '') return;
    
    if (!/[+\-*/]$/.test(expressao)) {
        expressao += operador;
    } else {
        expressao = expressao.slice(0, -1) + operador;
    }
    atualizarDisplay();
}

function adicionarDecimal() {
    const partes = expressao.split(/[+\-*/]/);
    const ultimaParte = partes[partes.length - 1];

    if (ultimaParte.includes('.')) return;
    
    if (expressao === '' || /[+\-*/]$/.test(expressao)) {
        expressao += '0.';
    } else {
        expressao += '.';
    }
    atualizarDisplay();
}

function deletar() {
    expressao = expressao.slice(0, -1);
    atualizarDisplay();
}

function limpar() {
    expressao = '';
    ultimoValor = '';
    atualizarDisplay();
}

function calcular() {
    if (expressao === '') return;

    try {
        const resultado = Function('"use strict"; return (' + expressao + ')')();
        ultimoValor = resultado.toString();
        expressao = resultado.toString();
        atualizarDisplay();
    } catch (erro) {
        display.textContent = 'Erro';
        expressao = '';
    }
}

function atualizarDisplay() {
    if (expressao === '') {
        display.textContent = '0';
    } else {
        display.textContent = expressao;
    }
}

// Suporte para teclado
document.addEventListener('keydown', function(evento) {
    if (evento.key >= '0' && evento.key <= '9') adicionarNumero(evento.key);
    if (evento.key === '.') adicionarDecimal();
    if (evento.key === '+' || evento.key === '-' || evento.key === '*' || evento.key === '/') {
        evento.preventDefault();
        adicionarOperador(evento.key);
    }
    if (evento.key === 'Enter') {
        evento.preventDefault();
        calcular();
    }
    if (evento.key === 'Backspace') {
        evento.preventDefault();
        deletar();
    }
    if (evento.key === 'Escape') limpar();
});

// Inicializa com 0
atualizarDisplay();
