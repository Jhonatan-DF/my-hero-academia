const lista = document.querySelectorAll('.item');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
console.log(lista)

const count = lista.length;
let active = 0;

next.addEventListener('click', () => {
    active++;
    if (active > count - 1) {
        active = 0;
    }
    lista.forEach(item => item.classList.remove('active'));
    lista[active].classList.add('active');
})

prev.addEventListener('click', () => {
    active--;
    if (active < 0) {
        active = count - 1;
    }
    lista.forEach(item => item.classList.remove('active'));
    lista[active].classList.add('active');
})