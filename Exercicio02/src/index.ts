interface Estudante {
    nome: string;
    notas: number[];
}

function calcularMedia(estudante: Estudante): void {
    let soma = 0;

    for (let i = 0; i < estudante.notas.length; i++) {
        soma += estudante.notas[i];
    }

    const media = soma / estudante.notas.length;

    if (media >= 7) {
        console.log(`Aluno: ${estudante.nome}`);
        console.log(`Media: ${media.toFixed(2)}`);
        console.log("Situacao: Aprovado");
    } else {
        console.log(`Aluno: ${estudante.nome}`);
        console.log(`Media: ${media.toFixed(2)}`);
        console.log("Situacao: Reprovado");
    }
}

const estudante1: Estudante = {
    nome: "Lanaro",
    notas: [8, 7, 9]
};

calcularMedia(estudante1);
