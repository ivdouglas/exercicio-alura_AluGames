// Variável que guarda quantos jogos estão alugados no momento
var jogosAlugados = 0;

// Função que mostra no console a quantidade atual de jogos alugados
function contarEExibirJogosAlugados (){
    console.log (`Qunatidade de jogos alugados no momento: ${jogosAlugados}`);
}

// Função chamada quando o usuário clica no botão "Alugar" ou "Devolver"
function alterarStatus (id) {

    // Seleciona o item da lista baseado no id recebido
    var gameClicado = document.getElementById(`game-${id}`);

    // Seleciona a div da imagem do jogo
    var imagem = gameClicado.querySelector('.dashboard__item__img');

    // Seleciona o botão dentro do item
    var botao = gameClicado.querySelector('.dashboard__item__button');

    // Seleciona o nome do jogo
    var nomeJogo = gameClicado.querySelector('.dashboard__item__name');

    // Verifica se a imagem *já* tem a classe que indica aluguel
    if (imagem.classList.contains('dashboard__item__img--rented')) {

        // Se tem, significa que o jogo está alugado → então devolve
        imagem.classList.remove('dashboard__item__img--rented');

        // Remove classe do botão para voltar ao estado original
        botao.classList.remove('dashboard__item__button--return');

        // Texto volta para "Alugar"
        botao.textContent = 'Alugar';

        // Diminui a quantidade de jogos alugados
        jogosAlugados--;
    } else {

        // Se não tem, significa que o jogo está disponível → então aluga
        imagem.classList.add('dashboard__item__img--rented');

        // Coloca classe que estiliza o botão como "Devolver"
        botao.classList.add('dashboard__item__button--return');

        // Muda texto para "Devolver"
        botao.textContent = 'Devolver';

        // Aumenta quantidade de jogos alugados
        jogosAlugados++;
    }

    // Após alterar o status, exibe no console o total atualizado
    contarEExibirJogosAlugados();
}

// Quando a página carrega por completo...
document.addEventListener('DOMContentLoaded', function() {

    // Conta quantos jogos JÁ começam alugados no HTML
    jogosAlugados = document.querySelectorAll('.dashboard__item__img--rented').length;

    // Exibe esse valor no console
    contarEExibirJogosAlugados();
});

// Função que recebe 3 números e os ordena em ordem crescente
function ordenarNumeros(a, b, c) {

    // Cria array com os 3 números e ordena usando comparação numérica
    const numerosOrdenados = [a, b, c].sort((x, y) => x - y);

    // Exibe o resultado já formatado e separado por vírgula
    console.log(`Números ordenados: ${numerosOrdenados.join(', ')}`);
}

// // Exemplo de uso:
// ordenarNumeros(3, 1, 5); // Deve exibir "Números ordenados: 1, 3, 5"
