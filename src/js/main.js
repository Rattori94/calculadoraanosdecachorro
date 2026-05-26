function calcularIdade() {
    const idade = document.getElementById('idade').value;
    const resultado = document.getElementById('resultado');

    if (idade === '' || idade < 0) {
        resultado.innerHTML = 'Digite uma idade válida.';
        return;
    }

    const idadeCanina = idade * 7;

    resultado.innerHTML =
        `A idade do cachorro é aproximadamente ${idadeCanina} anos caninos.`;
}