---
description: Reglas de seguridad defensiva obligatorias para mcp-conector (OWASP MCP03:2025, anti-SSRF, zero-secrets y PreToolUse gate).
---
# Security Guardrails — `mcp-conector`

1. **Seguridad MCP por defecto (`MCP03:2025`):** Todo endpoint MCP remoto debe exigir autenticación, CORS restringido y validación estricta de esquemas de entrada.
2. **Protección SSRF:** Bloquea peticiones server-side hacia `127.0.0.1`, `169.254.169.254`, rangos privados RFC1918 y `file://`.
3. **Cero secretos en código o git:** Prohibido leer, imprimir o commitear `.env`, claves API o tokens en `index.js/` o tests.
4. **Comandos destructivos e instaladores ciegos:** Prohibido `rm -rf`, `Remove-Item -Recurse -Force`, `git push --force`, `git reset --hard`, `curl | bash` y `irm | iex`.
