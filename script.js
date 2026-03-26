const fLogin = document.getElementById('formulario-login');
const eLogin = document.getElementById('ecra-login');
const ePrincipal = document.getElementById('ecra-principal');
const btn = document.getElementById('botao-tema');
const body = document.body;

btn.addEventListener('click', () => {
    body.classList.toggle('modo-escuro');
});

let compras = JSON.parse(localStorage.getItem('minha_carteira')) || [];

fLogin.addEventListener('submit', function(evento) {
    evento.preventDefault();

    const mail = document.getElementById('userEmail');
    const pass = document.getElementById('userPassword');
    const cartao = document.querySelector('.cartao-estilo');

    if (mail.value === "" || pass.value === "") {
        mail.classList.add('erro-input');
        pass.classList.add('erro-input');
        cartao.classList.add('animate__animated', 'animate__shakeX');
        setTimeout(() => cartao.classList.remove('animate__shakeX'), 1000);
        return;
    }

    if (mail.value === "admin@admin.pt" && pass.value === "Admin123!") {
        eLogin.classList.add('hidden');
        ePrincipal.classList.remove('hidden');
        atualizarEcra();
    } else {
        alert("Email ou password incorretos");
    }
});

document.getElementById('formulario-despesa').addEventListener('submit', function(e) {
    e.preventDefault();

    const nova = {
        titulo: document.getElementById('titulo').value,
        valor: parseFloat(document.getElementById('valor').value),
        data: document.getElementById('data').value,
        categoria: document.getElementById('categoria').value
    };

    compras.push(nova);
    localStorage.setItem('minha_carteira', JSON.stringify(compras));
    atualizarEcra();
    e.target.reset();
});

function atualizarEcra() {
    const lista = document.getElementById('lista-despesas');
    const totalUI = document.getElementById('total-valor');
    lista.innerHTML = "";
    let soma = 0;

    compras.forEach(item => {
        soma += item.valor;
        lista.innerHTML += `
            <li class="list-group-item d-flex justify-content-between align-items-center bg-transparent border-bottom border-secondary py-3 px-0">
                <div class="ps-2">
                    <h6 class="mb-0 fw-bold texto-principal">${item.titulo}</h6>
                    <small class="text-secondary">${item.data} • ${item.categoria}</small>
                </div>
                <span class="badge bg-danger p-2">-${item.valor.toFixed(2)}€</span>
            </li>
        `;
    });
    totalUI.innerText = soma.toFixed(2);
}

if (compras.length > 0) atualizarEcra();