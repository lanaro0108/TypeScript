"use strict";
function renderizarPerfil(usuario) {
    if (usuario.isAdmin) {
        console.log(`Usuario Administrador: ${usuario.nome} (${usuario.email})`);
    }
    else {
        console.log(`Usuario Comum: ${usuario.nome} (${usuario.email})`);
    }
}
const usuario1 = {
    id: 1,
    nome: "Kaio",
    email: "kaio@email.com",
    isAdmin: true
};
const usuario2 = {
    id: 2,
    nome: "Lorenzo",
    email: "lorenzo@email.com",
    isAdmin: false
};
renderizarPerfil(usuario1);
renderizarPerfil(usuario2);
