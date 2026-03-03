const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
r1.question('Qual é o raio do círculo?', (resposta1) => {
    let n1 = Number(resposta1)
    console.log ('A circunferência é: ' + (2 * 3.1415) * n1)
    r1.close();
});
