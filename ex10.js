const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
r1.question('Qual será o comprimento em metros?', (resposta1) => {
    r1.question('Qual será a largura em metros?', (resposta2) => {
        r1.question('Qual será a altura em metros?', (resposta3) =>{
        let n1 = Number(resposta1);
        let n2 = Number(resposta2);
        let n3 = Number(resposta3);

        console.log('O volume é de ' + (n1 * n2 * n3) + ' metros cúbicos');
        r1.close();
    });
});
});