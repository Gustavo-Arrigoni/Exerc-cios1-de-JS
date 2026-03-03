const readline = require('readline');

const r1 = readline.createInterface({
input: process.stdin,
output: process.stdout
});

r1.question ('Quantos graus Celsius desejas converter para Fahrenhiet? ', (resposta) => {
    let graus = Number(resposta);
    let conversao = graus * 9 / 5 + 32;
    console.log(conversao + ' ° Fahrenheit');
        r1.close();
});