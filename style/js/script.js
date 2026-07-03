// =============================
// LOGIN
// =============================

const formulario = document.getElementById("loginForm");

formulario.addEventListener("submit", function(e){

    e.preventDefault();

    const email = document.getElementById("email").value;

    const senha = document.getElementById("senha").value;

    const mensagem = document.getElementById("mensagem");

    if(email === "" || senha === ""){

        mensagem.style.color="red";

        mensagem.innerHTML="Preencha todos os campos.";

        return;

    }

    if(!email.includes("@")){

        mensagem.style.color="red";

        mensagem.innerHTML="E-mail inválido.";

        return;

    }

    if(senha.length < 6){

        mensagem.style.color="red";

        mensagem.innerHTML="A senha precisa ter no mínimo 6 caracteres.";

        return;

    }

    mensagem.style.color="#00ff66";

    mensagem.innerHTML="Login realizado com sucesso!";

});


// =============================
// CARROSSEL
// =============================

const imagens=[

"https://picsum.photos/900/400?1",

"https://picsum.photos/900/400?2",

"https://picsum.photos/900/400?3",

"https://picsum.photos/900/400?4"

];

let indice=0;

function trocarImagem(){

indice++;

if(indice>=imagens.length){

indice=0;

}

document.getElementById("slide").src=imagens[indice];

}

setInterval(trocarImagem,3000);