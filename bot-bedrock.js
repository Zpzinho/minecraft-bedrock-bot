const { createClient } = require('bedrock-protocol')

function createBot() {
  console.log("🚀 Iniciando bot para Bedrock...")

  const client = createClient({
    host: "zpzinho1323.aternos.me",      // IP do servidor Bedrock
    port: 31340,              // Porta padrão do Bedrock
    username: "BOT_BEDROCK",  // Nick do bot
    offline: true             // true = cracked, false = precisa de login XBL/Microsoft
  })

  client.on("join", () => {
    console.log("✅ Bot entrou no servidor Bedrock!")
  })

  client.on("text", (packet) => {
    console.log(`[CHAT] ${packet.message}`)
  })

  client.on("disconnect", (packet) => {
    console.log("🔌 Desconectado:", packet)
    setTimeout(createBot, 3000) // Reconectar
  })

  client.on("error", (err) => {
    console.error("❌ Erro:", err)
  })
}

createBot()