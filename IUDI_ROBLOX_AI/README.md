# IUDI ROBLOX AI

![Imagem promocional do aplicativo](assets/app-poster.png)

Ícone do aplicativo: `assets/app-icon.png`. Imagem promocional: `assets/app-poster.png`.

Aplicativo web responsivo para Android e PC, com interface roxo neon/preto e backend que conecta o chat a uma API compatível com OpenAI.

## Requisitos
- Node.js 18 ou superior
- Uma chave de API de um provedor compatível com a API OpenAI
- Conexão com a internet para conversar com a IA

## Iniciar no PC
1. Extraia o ZIP.
2. Abra um terminal na pasta `IUDI_ROBLOX_AI`.
3. Configure a variável `OPENAI_API_KEY` no ambiente do sistema/terminal.
4. Opcional: defina `OPENAI_MODEL` (padrão: `gpt-4o-mini`).
5. Execute `npm start`.
6. Abra `http://localhost:3000`.

### Exemplos de configuração

**Windows PowerShell (somente na janela atual):**
```powershell
$env:OPENAI_API_KEY="SUA_CHAVE"
$env:OPENAI_MODEL="gpt-4o-mini"
npm start
```

**Linux/macOS:**
```bash
export OPENAI_API_KEY="SUA_CHAVE"
export OPENAI_MODEL="gpt-4o-mini"
npm start
```

Não compartilhe sua chave. Não a coloque no `app.js`, `index.html` ou em qualquer arquivo público.

## APK Android
O código Android fica na pasta `android/` na raiz do repositório; o APK inclui a interface e os recursos do app. Como a chave da IA não pode ser incluída no APK, primeiro hospede o servidor Node.js conforme as instruções acima e configure `OPENAI_API_KEY` no servidor.

No APK, abra **Configurações**, informe o endereço do servidor (por exemplo, `https://meu-servidor.com`) e toque em **Salvar endereço**. O endereço pode ser HTTP para um servidor local na sua rede Wi-Fi, mas HTTPS é recomendado fora de uma rede confiável.

Configure também `CORS_ALLOWED_ORIGIN=https://appassets.androidplatform.net` no servidor. Para compilar localmente, use Java 17, Gradle 8.9 e Android SDK Platform 35:

```bash
cd android
gradle :app:assembleDebug
```

O APK de teste será gerado em `android/app/build/outputs/apk/debug/app-debug.apk`. O workflow **Build Android APK** também compila o APK e o publica como artefato baixável em GitHub Actions.

## O que já funciona
- Chat conectado ao endpoint configurado no servidor
- Interface adaptável para telas pequenas e grandes
- Ferramentas com prompts de partida para scripts, mapas, NPCs, GUI e jogos
- Histórico local no navegador
- Copiar respostas
- Verificação do status da conexão

## Sobre o tamanho do app
O ZIP contém o código, a interface e os recursos visuais. Não foi inflado artificialmente para 32 MB: tamanho de arquivo não aumenta a inteligência da IA. A capacidade depende do modelo conectado e das ferramentas habilitadas.

## Limitações importantes
- O app gera respostas e código. Ele não controla o Roblox Studio nem publica jogos automaticamente.
- O código gerado precisa ser revisado e testado no Roblox Studio.
- O histórico fica no armazenamento local do navegador.
- O ZIP não contém uma chave de API. O uso da API pode ter custos conforme o provedor e sua conta.

## Estrutura
- `index.html` — interface
- `styles.css` — visual e responsividade
- `app.js` — chat e interações
- `server.js` — backend e chamada segura à API
- `.env.example` — exemplo de variáveis de ambiente


## Launcher e assistente flutuante
- A seção **Launcher Roblox** tenta abrir o app Roblox no Android pelo link de aplicativo. No PC, abre o site oficial para você escolher uma experiência.
- Navegadores não conseguem confirmar de forma confiável se o Roblox está instalado. O próprio sistema operacional informa se o link pode ser aberto.
- O botão flutuante abre um mini assistente arrastável **dentro da janela do IUDI**.
- Por segurança e pelas limitações do navegador, esse painel não fica por cima de outros aplicativos, não injeta scripts e não executa código dentro do cliente Roblox.
- Para criar e testar scripts, use o Roblox Studio em uma experiência que você controla.


## Recursos adicionados na versão 1.3
- Biblioteca inicial com exemplos Luau de leaderstats, checkpoints e sprint.
- Checklist defensivo de segurança para RemoteEvents.
- Botões para copiar respostas, baixar a resposta em TXT e extrair blocos de código para LUA.
- A biblioteca é educativa; revise e teste os scripts no Roblox Studio.
