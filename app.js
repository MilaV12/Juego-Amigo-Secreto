// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// Lista para almacenar los nombres
let listaAmigos = [];

// Función para agregar un nombre
function adicionarAmigo() {
    const input = document.getElementById('input-nombre');
    const nombre = input.value.trim();
    if (!nombre) {
        alert('Por favor, ingresa un nombre válido.');
        return;
    }
    listaAmigos.push(nombre);
    input.value = '';
    mostrarLista();
}

// Función para mostrar la lista de nombres
function mostrarLista() {
    const lista = document.getElementById('lista-amigos');
    lista.innerHTML = '';
    listaAmigos.forEach(function(nombre) {
        const li = document.createElement('li');
        li.textContent = nombre;
        lista.appendChild(li);
    });
}

// Función para sortear un amigo
function sortearAmigo() {
    if (listaAmigos.length === 0) {
        alert('Agrega al menos un nombre antes de sortear.');
        return;
    }
    const indice = Math.floor(Math.random() * listaAmigos.length);
    const ganador = listaAmigos[indice];
    document.getElementById('resultado-sorteo').textContent = 'El amigo secreto es: ' + ganador;
}
