const alfabeto = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function cifrarCesar(texto, chave) {
    texto = texto.toUpperCase();
    let resultado = "";

    for (let i = 0; i < texto.length; i++) {
        const letra = texto[i];

        if (letra >= "A" && letra <= "Z") {
            const posicao = alfabeto.indexOf(letra);
            const novaPosicao = (posicao + chave) % 26;
            resultado = resultado + alfabeto[novaPosicao];
        } else {
            resultado = resultado + letra;
        }
    }

    return resultado;
}

function decifrarCesar(texto, chave) {
    chave = chave % 26;
    return cifrarCesar(texto, 26 - chave);
}
