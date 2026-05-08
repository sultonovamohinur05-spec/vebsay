import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Contact Form
  app.post("/api/contact", async (req, res) => {
    const { name, phone, message } = req.body;
    
    // Telegram Bot ma'lumotlari
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    const telegramText = `
🌟 *Yangi Buyurtma/Xabar!* 🌟

👤 *Ism:* ${name}
📞 *Telefon:* ${phone}
✉️ *Xabar:* ${message}

📅 *Sana:* ${new Date().toLocaleString('uz-UZ')}
    `;

    try {
      if (botToken && chatId && botToken !== "BOT_TOKEN_SHU_YERGA") {
        await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: telegramText,
            parse_mode: 'Markdown',
          }),
        });
      }

      console.log("Xabar qabul qilindi va Telegramga yuborildi:", { name, phone });
      res.status(200).json({ 
        success: true, 
        message: "Xabaringiz muvaffaqiyatli qabul qilindi. Tez orada bog'lanamiz!" 
      });
    } catch (error) {
      console.error("Telegramga yuborishda xatolik:", error);
      res.status(500).json({ success: false, message: "Xabar yuborishda xatolik yuz berdi." });
    }
  });

  // API Route for Products (Dynamic fetch example)
  app.get("/api/products", (req, res) => {
    const products = [
      { id: 1, name: "Lumina Gold Serum", price: "450,000 UZS" },
      { id: 2, name: "Velvet Matte Lipstick", price: "180,000 UZS" },
      { id: 3, name: "Hydrating Rose Mist", price: "125,000 UZS" },
      { id: 4, name: "Organic Glow Cream", price: "320,000 UZS" },
    ];
    res.json(products);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production settings
    const distPath = path.join(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
