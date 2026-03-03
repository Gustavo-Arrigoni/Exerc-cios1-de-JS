const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
r1.question('Qual é o preço do produto?', (resposta1) => {
    r1.question('De quantos % é o desconto?', (resposta2) => {
        let n1 = Number(resposta1);
        let n2 = Number(resposta2);
        let desconto = resposta1 * (resposta2 / 100);
        console.log('O valor final será de: R$' + (n1 - desconto) );
        r1.close();
    });
});