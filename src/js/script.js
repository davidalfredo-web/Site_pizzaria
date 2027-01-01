/* Menu Toogle */

function toogleMenu(){
    const icon = document.getElementById('menuIcon');

    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-xmark');
    icon.classList.toggle('active');
}

document.querySelector('.menu-btn').addEventListener('click', () => {
    document.querySelector('.menu-mobile-tablet').classList.toggle('active');
});