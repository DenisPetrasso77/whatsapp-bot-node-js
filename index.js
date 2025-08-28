import { Client } from "whatsapp-web.js";
import qrcode from "qrcode-terminal";

// Crear cliente
const client = new Client();

// Mostrar QR para loguearse
client.on("qr", qr => {
    qrcode.generate(qr, { small: true });
});

// Avisar cuando esté listo
client.on("ready", () => {
    console.log("✅ Bot conectado a WhatsApp!");
});

// Escuchar mensajes
client.on("message", msg => {
    const texto = msg.body.toLowerCase().trim();

    switch (texto) {
        case "ping":
            client.sendMessage(msg.from, "pong 🏓"); // envía directamente al chat
            break;
        case "hola":
            client.sendMessage(msg.from, "¡Hola! Soy tu bot 🤖");
            break;
        case "!hora":
            const hora = new Date().toLocaleTimeString();
            client.sendMessage(msg.from, "⏰ La hora actual es: " + hora);
            break;
        case "!chiste":
            const chistes = [
                "¿Por qué el libro de matemáticas estaba triste? Porque tenía demasiados problemas 📘😂",
                "¿Qué le dice una impresora a otra? —¿Esa hoja es tuya o es una impresión mía? 🖨️😆",
                "Me iba a comprar un reloj… pero no tenía tiempo ⌚🤣", 
               
            ];
            const random = chistes[Math.floor(Math.random() * chistes.length)];
            client.sendMessage(msg.from, random);
            break;
        case "!ayuda":
            client.sendMessage(msg.from, "📖 Comandos disponibles:\n- ping\n- hola\n- !hora\n- !chiste");
            break;
    }
});


// Inicializar
client.initialize();

