const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const CORS_ALLOWED_ORIGINS = (process.env.CORS_ALLOWED_ORIGIN || "https://appassets.androidplatform.net")
  .split(",").map(origin => origin.trim()).filter(Boolean);
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml"
};

function send(res, status, data, type = "application/json; charset=utf-8") {
  res.writeHead(status, { "Content-Type": type, "Cache-Control": "no-store" });
  res.end(typeof data === "string" ? data : JSON.stringify(data));
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", chunk => {
      body += chunk;
      if (body.length > 1_000_000) { reject(new Error("Pedido muito grande.")); req.destroy(); }
    });
    req.on("end", () => {
      try { resolve(JSON.parse(body || "{}")); } catch { reject(new Error("JSON inválido.")); }
    });
    req.on("error", reject);
  });
}
function applyApiCors(req, res) {
  const origin = req.headers.origin;
  if (!origin) return true;
  let sameHost = false;
  try { sameHost = new URL(origin).host === req.headers.host; } catch {}
  if (!sameHost && !CORS_ALLOWED_ORIGINS.includes(origin)) return false;
  res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  return true;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  if (url.pathname.startsWith("/api/") && !applyApiCors(req, res)) {
    return send(res, 403, { error: "Origem não autorizada." });
  }
  if (url.pathname.startsWith("/api/") && req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  if (req.method === "GET" && url.pathname === "/api/status") {
    return send(res, 200, {
      ok: true,
      configured: Boolean(process.env.OPENAI_API_KEY),
      model: process.env.OPENAI_MODEL || "gpt-4o-mini"
    });
  }

  if (req.method === "POST" && url.pathname === "/api/chat") {
    try {
      const body = await readBody(req);
      const messages = Array.isArray(body.messages) ? body.messages.slice(-20) : [];
      if (!messages.length) return send(res, 400, { error: "Envie uma mensagem para começar." });
      if (!process.env.OPENAI_API_KEY) {
        return send(res, 503, { error: "A IA ainda não foi configurada. Adicione OPENAI_API_KEY ao ambiente do servidor e reinicie o app." });
      }

      const system = {
        role: "system",
        content: `Você é o IUDI ROBLOX AI, um assistente amplo e avançado, com foco especial em desenvolvimento Roblox Studio. Ajude também com assuntos gerais, programação, tecnologia, estudos e criatividade. Se não souber algo com certeza, diga isso e explique como verificar.
Responda em português do Brasil, com clareza e foco em projetos legítimos no Roblox.
Ajude a criar jogos, scripts Luau, interfaces, mapas, NPCs, sistemas de moedas, lojas, missões e documentação.
Quando escrever código, indique onde colocar cada Script, LocalScript ou ModuleScript no Explorer e forneça código completo quando possível.
Use APIs atuais e padrões seguros do Roblox. Nunca solicite a senha do usuário ou dados privados.
Não prometa publicar ou testar diretamente no Roblox Studio. Explique limitações e inclua passos de teste.
Organize respostas longas em etapas.`
      };

      const upstream = await fetch(process.env.OPENAI_BASE_URL || "https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || "gpt-4o-mini",
          messages: [system, ...messages],
          temperature: 0.7
        })
      });
      const data = await upstream.json().catch(() => ({}));
      if (!upstream.ok) {
        const msg = data?.error?.message || `Erro do provedor de IA (${upstream.status}).`;
        return send(res, upstream.status, { error: msg });
      }
      const answer = data?.choices?.[0]?.message?.content;
      if (!answer) return send(res, 502, { error: "A IA não retornou uma resposta válida." });
      return send(res, 200, { answer });
    } catch (err) {
      return send(res, 500, { error: err.message || "Erro interno." });
    }
  }

  if (req.method !== "GET" && req.method !== "HEAD") return send(res, 405, { error: "Método não permitido." });

  let pathname = decodeURIComponent(url.pathname);
  if (pathname === "/") pathname = "/index.html";
  const target = path.normalize(path.join(ROOT, pathname));
  if (!target.startsWith(ROOT)) return send(res, 403, { error: "Acesso negado." });
  fs.readFile(target, (err, content) => {
    if (err) return send(res, 404, "Arquivo não encontrado.", "text/plain; charset=utf-8");
    res.writeHead(200, { "Content-Type": MIME[path.extname(target)] || "application/octet-stream" });
    res.end(content);
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`IUDI ROBLOX AI disponível em http://localhost:${PORT}`);
});