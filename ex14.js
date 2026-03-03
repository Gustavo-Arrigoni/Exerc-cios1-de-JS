const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
r1.question('Quantos USD deseja converter?', (resposta1) => {
    r1.question('Qual a cotação atual?', (resposta2) => {
        let n1 = Number(resposta1);
        let n2 = Number(resposta2);


        console.log('O valor em reais é: R$' + (n1 * n2));
        r1.close();
    
});
});