function contagemFor() {
    let numero, contador, mensagem = "CONTAGEM COM FOR\n";

    numero = parseInt(prompt("contagem até 500, digite um numero menor que 500 e eu direi o que é par ou impar:"));

    for (contador = numero; contador <= 500; contador = contador + 1) {

        if (contador % 2 === 0) {
            mensagem = mensagem + contador + " - PAR \n";
        } else {
            mensagem = mensagem + contador + " - iMPAR \n";
        }
    }
    alert(mensagem)
}

function TabuadaWhile() {
    let numero, contador, mensagem = "CONTAGEM COM WHILE\n";

    contador = 1;

   numero = parseInt(prompt("digite um numero"))
    while (contador <= 10  ) {
        //mensagem = mensagem + numero + " x " + contador + " = " + numero*contador + '\n';
        mensagem += `${numero} x ${contador} = ${numero*contador}\n`;
        contador++; 
    } 
   
    alert(mensagem);
}

function InicioFimDO() {
    let contador, inicio, fim, mensagem = "CONTAGEM COM WHILE\n";

    do {
        inicio = parseInt(prompt("Digite o primeiro número."));
        fim = parseInt(prompt("Digite o segundo número."));
        if (fim <= inicio) {
            alert("O número fim deve ser maior que o número início");
        }
    } while (fim <= inicio);

    contador = inicio + 1;

    mensagem += `${inicio} - inicio\n`;

    while (contador < fim) {
        mensagem += `${contador}\n`;
        contador++;
    }

    mensagem += `${fim} - fim\n`;

    alert(mensagem);
}
