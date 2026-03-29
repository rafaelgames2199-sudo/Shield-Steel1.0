const player = document.getElementById('player');
const mundo = document.getElementById('mundo');

let posX = 50; 
let velocidade = 0;
let cameraX = 0;

// Configuração dos links das portas
const linksPortas = [
    "file:///storage/emulated/0/Pixelar/index.html", // Porta 0
    "index.html",                                   // Porta 1
    "fase2.html",                                   // Porta 2
    "fase3.html"                                    // Porta 3
];

function iniciarMover(direcao) {
    velocidade = (direcao === 'dir') ? 7 : -7;
}

function pararMover() {
    velocidade = 0;
}

function entrarNaPorta() {
    for (let i = 0; i < 4; i++) {
        let porta = document.getElementById('p' + i);
        // Calcula a distância entre o centro do player e a porta
        let distancia = Math.abs(posX - porta.offsetLeft);
        
        if (distancia < 60) {
            window.location.href = linksPortas[i];
            return;
        }
    }
}

function gameLoop() {
    // Atualiza posição do jogador
    posX += velocidade;
    if (posX < 0) posX = 0; // Impede sair do mapa no início
    
    player.style.left = posX + "px";

    // Vira o personagem conforme a direção
    if (velocidade > 0) player.style.transform = "scaleX(1)";
    if (velocidade < 0) player.style.transform = "scaleX(-1)";

    // --- LÓGICA DA CÂMERA ---
    // Faz o mundo deslizar para o lado oposto do movimento
    cameraX = posX - (window.innerWidth / 2) + 50;
    
    if (cameraX < 0) cameraX = 0; // Trava a câmera no começo do mapa
    
    mundo.style.transform = `translateX(${-cameraX}px)`;

    requestAnimationFrame(gameLoop);
}

// Inicia o loop
gameLoop();
