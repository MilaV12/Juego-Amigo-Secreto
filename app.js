// Desafío Amigo Secreto – Alura Latam (ONE)

// Lista para almacenar los nombres
let listaAmigos = [];

// Agrega un nombre a la lista
function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();
    if (!nombre) {
        alert('Por favor, ingresa un nombre válido.');
        return;
    }
    listaAmigos.push(nombre);
    input.value = '';
    mostrarLista();
}

// Muestra la lista de nombres en pantalla
function mostrarLista() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    listaAmigos.forEach(function (nombre) {
        const li = document.createElement('li');
        li.textContent = nombre;
        lista.appendChild(li);
    });
}

// Sortea un amigo al azar
function sortearAmigo() {
    if (listaAmigos.length === 0) {
        alert('Agrega al menos un nombre antes de sortear.');
        return;
    }
    const indice = Math.floor(Math.random() * listaAmigos.length);
    const ganador = listaAmigos[indice];
    document.getElementById('resultado').innerHTML = '<li>El amigo secreto es: ' + ganador + '</li>';
}
