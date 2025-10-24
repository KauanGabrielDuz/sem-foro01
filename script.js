/* script.js - Semáforo Interativo com Jumpscare + Áudio (sem subpastas)
   - Após 2 ciclos completos, exibe a imagem jumpscare e toca o som jumpscare.mp3.
*/

/* ----- Config / elementos ----- */
const LUZES = ['vermelho', 'amarelo', 'verde']; // ordem da sequência
let indiceAtual = 0;
let sequenciaIntervaloId = null;

const statusEl = document.getElementById('status');
const rangeVel = document.getElementById('rangeVel');
const valorVel = document.getElementById('valorVel');

const botIniciar = document.getElementById('iniciar');
const botParar   = document.getElementById('parar');
const botVermelho = document.getElementById('btnVermelho');
const botAmarelo  = document.getElementById('btnAmarelo');
const botVerde    = document.getElementById('btnVerde');

/* ----- Funções de controle das luzes ----- */
function apagarTodas() {
  LUZES.forEach(cor => {
    const el = document.getElementById(cor);
    if (el) el.classList.remove('acesa');
  });
}

function acender(cor) {
  apagarTodas();
  const el = document.getElementById(cor);
  if (el) el.classList.add('acesa');
  statusEl.innerText = `Estado atual: ${cor.toUpperCase()}`;
}

function acenderVermelho() { acender('vermelho'); }
function acenderAmarelo()  { acender('amarelo');  }
function acenderVerde()    { acender('verde');    }

/* ----- Temporizador / sequência automática ----- */
function obterDelay() {
  return parseInt(rangeVel.value, 10);
}

function iniciarSequencia() {
  if (sequenciaIntervaloId !== null) return;

  indiceAtual = 0;
  acender(LUZES[indiceAtual]);

  let contadorCiclos = 0;
  const jumpscareImg = document.getElementById('jumpscare');
  const jumpscareAudio = document.getElementById('audioJumpscare');

  sequenciaIntervaloId = setInterval(() => {
    indiceAtual = (indiceAtual + 1) % LUZES.length;
    acender(LUZES[indiceAtual]);

    // Quando voltar para vermelho = 1 ciclo completo
    if (indiceAtual === 0) {
      contadorCiclos++;

      // Após 2 ciclos → ativa jumpscare
      if (contadorCiclos === 2) {
        acionarJumpscare(jumpscareImg, jumpscareAudio);
        contadorCiclos = 0;
      }
    }
  }, obterDelay());

  statusEl.innerText = 'Sequência iniciada';
}

function pararSequencia() {
  if (sequenciaIntervaloId !== null) {
    clearInterval(sequenciaIntervaloId);
    sequenciaIntervaloId = null;
  }
  apagarTodas();
  statusEl.innerText = 'Sequência pausada';
}

function atualizarIntervaloSeRodando() {
  if (sequenciaIntervaloId !== null) {
    clearInterval(sequenciaIntervaloId);
    sequenciaIntervaloId = setInterval(() => {
      indiceAtual = (indiceAtual + 1) % LUZES.length;
      acender(LUZES[indiceAtual]);
    }, obterDelay());
  }
  valorVel.innerText = `${obterDelay()} ms`;
}

/* ----- Controle manual ----- */
function acionarCorManualmente(cor) {
  if (sequenciaIntervaloId !== null) {
    clearInterval(sequenciaIntervaloId);
    sequenciaIntervaloId = null;
  }
  acender(cor);
  statusEl.innerText = `Selecionado manualmente: ${cor.toUpperCase()}`;
}

/* ----- Função do jumpscare com áudio ----- */
function acionarJumpscare(imgEl, audioEl) {
  if (!imgEl) return;
  imgEl.classList.remove('oculto');

  // toca o som
  if (audioEl) {
    audioEl.currentTime = 0;
    audioEl.play().catch(() => {}); // ignora erro se o autoplay for bloqueado
  }

  let piscadas = 0;
  const intervalo = setInterval(() => {
    imgEl.classList.toggle('visivel');
    piscadas++;
    if (piscadas >= 6) { // 3 piscadas completas
      clearInterval(intervalo);
      imgEl.classList.remove('visivel');
      imgEl.classList.add('oculto');
    }
  }, 100);
}

/* ----- Eventos e inicialização ----- */
document.addEventListener('DOMContentLoaded', () => {
  valorVel.innerText = `${obterDelay()} ms`;
});

botIniciar.addEventListener('click', iniciarSequencia);
botParar.addEventListener('click', pararSequencia);
botVermelho.addEventListener('click', () => acionarCorManualmente('vermelho'));
botAmarelo.addEventListener('click',  () => acionarCorManualmente('amarelo'));
botVerde.addEventListener('click',    () => acionarCorManualmente('verde'));

rangeVel.addEventListener('input', atualizarIntervaloSeRodando);
