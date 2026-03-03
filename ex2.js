const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
r1.question('Qual será o primeiro número?', (resposta1) => {
    r1.question('Qual será o segundo número?', (resposta2) => {
        let n1 = Number(resposta1);
        let n2 = Number(resposta2);

        console.log('Soma: ' + (n1 + n2));
        console.log('Substração: ' + (n1 - n2));
        console.log('Multiplicação: '(n1 * n2));
        console.log('Divisão: '(n1 / n2));
        r1.close();
    });
});
