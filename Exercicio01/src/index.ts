interface Usuario {
    id: number;
    nome: string;
    email: string;
    isAdmin: boolean;
}

function renderizarPerfil(usuario: Usuario): void {
    if (usuario.isAdmin) {
        console.log(`Usuario Administrador: ${usuario.nome} (${usuario.email})`);
    } else {
        console.log(`Usuario Comum: ${usuario.nome} (${usuario.email})`);
    }
}

const usuario1: Usuario = {
    id: 1,
    nome: "Laura",
    email: "laura@email.com",
    isAdmin: true
};

const usuario2: Usuario = {
    id: 2,
    nome: "Lau",
    email: "lau@email.com",
    isAdmin: false
};

renderizarPerfil(usuario1);
renderizarPerfil(usuario2);
