# Checklist de segurança para RemoteEvents

1. Considere todos os dados enviados pelo cliente como não confiáveis.
2. Valide tipos, limites numéricos, distância e estado da partida no servidor.
3. Nunca permita que o cliente determine sozinho moedas, dano, inventário ou recompensas.
4. Aplique limites de frequência (rate limiting) por jogador.
5. Verifique permissões no servidor antes de ações administrativas.
6. Não confie em nomes de objetos enviados pelo cliente; procure os objetos em locais controlados.
7. Registre ações importantes sem armazenar senhas ou dados sensíveis.
8. Teste em uma experiência privada e corrija os problemas antes de publicar.
