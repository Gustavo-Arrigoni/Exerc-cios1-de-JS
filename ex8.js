const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
r1.question('Qual é o seu salário?', (resposta1) => {

    let n1 = Number(resposta1);
    console.log('Seu salário após um aumento de 10% corresponde a: R$' + (n1 * 0,10 + n1) );

    r1.close();
});
