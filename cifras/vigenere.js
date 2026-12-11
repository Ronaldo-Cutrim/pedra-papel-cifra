function cifrarVigenere(texto, chave) {
    texto = texto.toUpperCase();
    chave = chave.toUpperCase();

    if (chave === "") {
        return texto;
    }

    let resultado = "";
    let posicaoNaChave = 0;

    for (let i = 0; i < texto.length; i++) {
        const letra = texto[i];

        if (letra >= "A" && letra <= "Z") {
            const letraDaChave = chave[posicaoNaChave % chave.length];
            const deslocamento = alfabeto.indexOf(letraDaChave);
            resultado = resultado + cifrarCesar(letra, deslocamento);
            posicaoNaChave++;
        } else {
            resultado = resultado + letra;
        }
    }

    return resultado;
}

function decifrarVigenere(texto, chave) {
    texto = texto.toUpperCase();
    chave = chave.toUpperCase();

    if (chave === "") {
        return texto;
    }

    let resultado = "";
    let posicaoNaChave = 0;

    for (let i = 0; i < texto.length; i++) {
        const letra = texto[i];

        if (letra >= "A" && letra <= "Z") {
            const letraDaChave = chave[posicaoNaChave % chave.length];
            const deslocamento = alfabeto.indexOf(letraDaChave);
            resultado = resultado + decifrarCesar(letra, deslocamento);
            posicaoNaChave++;
        } else {
            resultado = resultado + letra;
        }
    }

    return resultado;
}
