var socket = io.connect("http://localhost:4000");

var persona = document.getElementById("persona"),
    appChat = document.getElementById("app-chat"),
    panelBienvenida = document.getElementById("panel-bienvenida"),
    usuario = document.getElementById("usuario"),
    mensaje = document.getElementById("mensaje"),
    botonEnviar = document.getElementById("enviar"),
    escribiendoMensaje = document.getElementById("escribiendo-mensaje"),
    output = document.getElementById("output");

// 🔊 Cargar sonido de notificación
var sonidoMensaje = new Audio("notificacion.mp3");

botonEnviar.addEventListener('click', function() {
    if (mensaje.value) {
        socket.emit('chat', {
            mensaje: mensaje.value,
            usuario: usuario.value
        });
    }
    mensaje.value = '';
});

mensaje.addEventListener('keyup', function() {
    if (persona.value) {
        socket.emit('typing', {
            nombre: usuario.value,
            texto: mensaje.value
        });
    }
});

socket.on('chat', function(data) {
    escribiendoMensaje.innerHTML = "";
    output.innerHTML += '<p><strong>' + data.usuario + ' :</strong> ' + data.mensaje + '</p>';
    output.scrollTop = output.scrollHeight;

    // 🔊 Reproducir sonido máximo 3 segundos (solo si el mensaje es de otro usuario)
    if (data.usuario !== usuario.value) {
        sonidoMensaje.currentTime = 0; // reinicia al inicio
        sonidoMensaje.play();

        setTimeout(() => {
            sonidoMensaje.pause();      // pausa a los 3s
            sonidoMensaje.currentTime = 0; // vuelve al inicio
        }, 3000);
    }
});

function ingresarAlChat() {
    if (persona.value) {
        panelBienvenida.style.display = "none";
        appChat.style.display = "block";
        var nombreDeUsuario = persona.value;
        usuario.value = nombreDeUsuario;
        usuario.readOnly = true;
    }
}
