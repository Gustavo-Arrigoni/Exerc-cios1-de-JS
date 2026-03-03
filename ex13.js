const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
r1.question('Quantos reais deseja converter para USD?', (resposta1) => {
        let n1 = Number(resposta1);
        let n2 = 5.27;

        let usd = n1 / n2;
        console.log ('Você terá USD ' + usd);
        r1.close();
    });