const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth(), 
    puppeteer: {
        handleSIGINT: false,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
    }
});

client.on('qr', (qr) => {
    console.log('--- SCAN QR CODE DI BAWAH INI ---');
    qrcode.generate(qr, {small: false}); 
});

client.on('ready', () => {
    console.log('Bot FreshMart sudah online dan siap menerima pesanan!');
});

client.on('message', async (msg) => {
    if (msg.body.includes('PESANAN BARU - FRESHMART')) {
        console.log(`Ada pesanan masuk dari: ${msg.from}`);
        
        await msg.reply('Terima kasih! Pesanan Anda telah diterima oleh sistem FreshMart. Admin kami akan segera memproses pesanan tersebut. Silakan tunggu konfirmasi selanjutnya ya! 😊');
    }
});

client.initialize();