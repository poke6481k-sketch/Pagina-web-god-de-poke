// --- Variables principales ---
const input = document.getElementById('itemInput');
const lista = document.getElementById('lista');
const addBtn = document.getElementById('addBtn');
const contador = document.getElementById('contador');

// --- Crear un nuevo elemento ---
function crearItem(texto) {
    const li = document.createElement('li');
    const spanTexto = document.createElement('span');
    spanTexto.textContent = texto;

    const btnComprar = document.createElement('button');
    btnComprar.textContent = "✔";
    btnComprar.classList.add('buy-btn');

    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = "✖";
    btnEliminar.classList.add('delete-btn');

    // Marcar como comprado
    btnComprar.addEventListener('click', () => {
        spanTexto.classList.toggle('comprado');
        if (spanTexto.classList.contains('comprado')) {
            btnComprar.textContent = "↺";
        } else {
            btnComprar.textContent = "✔";
        }
        actualizarContador();
    });

    // Eliminar ingrediente
    btnEliminar.addEventListener('click', () => {
        li.remove();
        actualizarContador();
    });

    li.appendChild(spanTexto);
    li.appendChild(btnComprar);
    li.appendChild(btnEliminar);
    lista.appendChild(li);

    actualizarContador();
}

// --- Agregar ingrediente ---
addBtn.addEventListener('click', () => {
    const texto = input.value.trim();
    if (texto !== "") {
        crearItem(texto);
        input.value = "";
    }
});

// Permitir presionar Enter
input.addEventListener('keypress', e => {
    if (e.key === 'Enter') addBtn.click();
});

// --- Actualizar contador ---
function actualizarContador() {
    const total = lista.children.length;
    const comprados = document.querySelectorAll('.comprado').length;
    contador.textContent = `Comprados: ${comprados} / ${total}`;
}
