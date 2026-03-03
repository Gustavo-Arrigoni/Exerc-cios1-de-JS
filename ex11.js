const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
r1.question('Qual é o preço do KwH?', (resposta1) => {
    r1.question('Qual é o consumo em KhW?', (resposta2) => {
        let n1 = Number(resposta1);
        let n2 = Number(resposta2);

        console.log('O valor total da conta será de: R$' + (n1 * n2) );
        r1.close();
    });
});