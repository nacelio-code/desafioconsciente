const DESAFIOS = [
    "Beba 2L de água hoje.",
    "Use o transporte público ou vá a pé/bike.",
    "Faça 10 minutos de alongamento.",
    "Coma uma porção extra de vegetais.",
    "Leia 15 minutos sobre um tema novo."
];

const CONQUISTAS = [
    { pontos: 50, nome: "Novato Consciente" },
    { pontos: 100, nome: "Hábito de Ferro" },
    { pontos: 200, nome: "Guru do Bem-Estar" }
];

let pontuacao = parseInt(localStorage.getItem('dc_pontuacao')) || 0;
let conquistasDesbloqueadas = JSON.parse(localStorage.getItem('dc_conquistas')) || [];
let dataUltimoDesafio = localStorage.getItem('dc_dataDesafio');
let desafioAtualIndex = parseInt(localStorage.getItem('dc_desafioIndex')) || 0;

const DESAFIO_CONCLUIDO = "Desafio Concluído! Volte amanhã para um novo.";
const PONTOS_POR_DESAFIO = 10;

document.addEventListener('DOMContentLoaded', carregarEstado);

function carregarEstado() {
    const hoje = new Date().toDateString();
    
    // Se for um novo dia, carrega um novo desafio
    if (dataUltimoDesafio !== hoje) {
        desafioAtualIndex = Math.floor(Math.random() * DESAFIOS.length);
        localStorage.setItem('dc_dataDesafio', hoje);
        localStorage.setItem('dc_desafioIndex', desafioAtualIndex);
        localStorage.setItem('dc_concluidoHoje', 'false');
    }
    
    atualizarUI();
}

function atualizarUI() {
    document.getElementById('pontuacao').textContent = pontuacao;
    document.getElementById('conquistas').textContent = conquistasDesbloqueadas.length;
    
    const tituloDesafio = document.getElementById('titulo-desafio');
    const btnConcluir = document.getElementById('btn-concluir');
    const concluidoHoje = localStorage.getItem('dc_concluidoHoje') === 'true';

    tituloDesafio.textContent = concluidoHoje ? DESAFIO_CONCLUIDO : DESAFIOS[desafioAtualIndex];
    btnConcluir.disabled = concluidoHoje;
    btnConcluir.textContent = concluidoHoje ? '✅ Concluído!' : `Concluir e Ganhar ${PONTOS_POR_DESAFIO} Pontos`;

    renderizarConquistas();
}

function concluirDesafio() {
    if (localStorage.getItem('dc_concluidoHoje') === 'true') return;

    pontuacao += PONTOS_POR_DESAFIO;
    localStorage.setItem('dc_pontuacao', pontuacao);
    localStorage.setItem('dc_concluidoHoje', 'true');

    verificarConquistas();
    atualizarUI();
    alert(`Parabéns! Você ganhou ${PONTOS_POR_DESAFIO} pontos!`);
}

function verificarConquistas() {
    CONQUISTAS.forEach(conq => {
        if (pontuacao >= conq.pontos && !conquistasDesbloqueadas.includes(conq.nome)) {
            conquistasDesbloqueadas.push(conq.nome);
            localStorage.setItem('dc_conquistas', JSON.stringify(conquistasDesbloqueadas));
            alert(`🏆 NOVA CONQUISTA DESBLOQUEADA: ${conq.nome}!`);
        }
    });
}

function renderizarConquistas() {
    const lista = document.getElementById('lista-conquistas');
    lista.innerHTML = '';
    
    if (conquistasDesbloqueadas.length === 0) {
        lista.innerHTML = '<li>Nenhuma conquista ainda. Comece a ganhar pontos!</li>';
        return;
    }
    
    conquistasDesbloqueadas.forEach(nome => {
        const li = document.createElement('li');
        li.textContent = `⭐ ${nome}`;
        lista.appendChild(li);
    });
}