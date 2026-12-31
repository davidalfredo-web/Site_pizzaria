/* Menu Toogle */

function toogleMenu(){
    const icon = document.getElementById('menuIcon');

    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-xmark');
    icon.classList.toggle('active');
}

document.querySelector('.menu-btn').addEventListener('click', () => {
    document.querySelector('.menu-mobile-tablet').classList.toggle('active');
})

/* Uma pequena manipulação do JS */

const nome = document.getElementById('nome_id');
const email = document.getElementById('email_id');
const number = document.getElementById('number_id');
const message = document.getElementById('msg_id');
const btn = document.getElementById('btn');

var idUser = 0;

const dbUser = [];

btn.addEventListener('click', (e) => {
    e.preventDefault();

    idUser++;

    const user = {
        id: idUser,
        nome: nome.value,
        email: email.value,
        number: number.value,
        msg: message.value
    }

    dbUser.push(user);

    console.log(dbUser);

})