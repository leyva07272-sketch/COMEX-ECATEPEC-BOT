const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());

// TUS DATOS DE COMEX ECATEPEC
const TOKEN = 'EAAMdfnPzEc8BSMd9nqGkDZC9UBJypZApnTRGNcba3gGBgp4nZA9ZB8lJ7po5TVhhqeVwfvZARcpPZBFlvXvBwYi9ZBklDOKfZAtCoZCOQgn5SJRsMdkMdPZAzZAHvc4yyCfgGBJrk75MHYZCzkA6ujzUm8MuZChy008IDBMuLcEyuWv982CqkeZA6F5Abst1bqlWSiVPL6tnMHI7sXMl2ueT0tmFa9EBlAaYjECarWKo6YMocL1s8f13fuFEFtVMq9yGI6HdzO4O2ISMMz2p0dmLlhXqZBy';
const PHONE_NUMBER_ID = '1265599533299162';
const VERIFY_TOKEN = 'comex_ecatepec_123';

// VERIFICACIÓN DE META
app.get('/webhook', (req, res) => {
  if (req.query['hub.verify_token'] === VERIFY_TOKEN) {
    res.send(req.query['hub.challenge']);
  } else {
    res.sendStatus(403);
  }
});

// RECIBIR MENSAJES
app.post('/webhook', async (req, res) => {
  const message = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
  if (message) {
    const from = message.from;
    const text = message.text?.body?.toLowerCase() || '';
    
    let reply = '';
    
    if (text.includes('hola') || text.includes('menu') || text.includes('inicio')) {
      reply = `🎨 *¡Hola! Bienvenido a Comex Ecatepec* 🏠\n\nSoy tu asesor virtual. ¿En qué te ayudo?\n\n1️⃣ Catálogo de colores\n2️⃣ Cotizar pintura (Vinimex, Velmar)\n3️⃣ Promociones del mes\n4️⃣ Ubicación y horario\n5️⃣ Hablar con asesor\n\nEscribe el número de la opción.`;
    } else if (text.includes('1') || text.includes('color')) {
      reply = `🎨 *Catálogo Comex*\n\nTenemos más de 3000 colores:\n• Vinimex Total - Anti-hongos\n• Velmar Esmaltes\n• Real Flex\n\n¿Para qué espacio necesitas? (Sala, recámara, fachada, cocina)\nMándame una foto de tu espacio y te recomiendo color.`;
    } else if (text.includes('2') || text.includes('cotiz')) {
      reply = `🧮 *Cotizador rápido*\n\nDime:\n1. ¿Cuántos metros vas a pintar? Ej: 4x4\n2. ¿Qué línea? Vinimex ($1200 aprox cubeta 19L) o Velmar esmalte\n\nTe hago la cuenta al momento.`;
    } else if (text.includes('3') || text.includes('promo')) {
      reply = `🔥 *Promos Comex Ecatepec - Agosto*\n\n• Vinimex 19L + 4L Gratis\n• 3x2 en brochas\n• 20% en impermeabilizantes\n\n¿Te aparto algo?`;
    } else if (text.includes('4') || text.includes('ubic') || text.includes('horario')) {
      reply = `📍 *Comex Ecatepec*\n\nAv. Central, Ecatepec de Morelos\n🕘 Lunes a Sábado 8am - 7pm\nDomingo 9am - 3pm\n\n📲 Envía ubicación por WhatsApp y te mando ruta.`;
    } else {
      reply = `Gracias por tu mensaje: "${message.text?.body}"\n\nEscribe *MENU* para ver opciones de Comex Ecatepec 🎨`;
    }

    await axios.post(`https://graph.facebook.com/v20.0/${PHONE_NUMBER_ID}/messages`, {
      messaging_product: 'whatsapp',
      to: from,
      text: { body: reply }
    }, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    });
  }
  res.sendStatus(200);
});

app.get('/', (req, res) => res.send('Bot Comex Ecatepec Activo ✅'));

app.listen(10000, () => console.log('Bot Comex funcionando'));
