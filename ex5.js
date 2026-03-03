const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
r1.question('Qual é o tamanho da base em metros?', (resposta1) => {
    r1.question('Qual é a altura em metros?', (resposta2) => {
        let n1 = Number(resposta1);
        let n2 = Number(resposta2);

        console.log('A área do retangulo é: ' + (n1 * n2) + ' metros');
        r1.close();
    });
});