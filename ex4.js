const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
r1.question('Qual é o seu peso em Quilogramas?', (resposta1) => {
    r1.question('Qual é a sua altura em Metros?', (resposta2) => {
        let n1 = Number(resposta1);
        let n2 = Number(resposta2);

        let imc = n1 / (n2 * n2);
        console.log ('Seu indíce de massa corporal é :' + imc)
        r1.close();
    });
});