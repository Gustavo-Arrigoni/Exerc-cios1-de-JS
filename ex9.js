const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
r1.question('Qual será a primeira nota?', (resposta1) => {
    r1.question('Qual será a segunda nota?', (resposta2) => {
        r1.question('Qual é a terceira nota?', (resposta3) =>{
        let n1 = Number(resposta1);
        let n2 = Number(resposta2);
        let n3 = Number(resposta3);

        console.log('A média ponderada das três notas é: ' + (n1*2 + n2*3 + n3*5) /10);
        r1.close();
    });
});
});