# AGENTS.md — `mcp-conector` (MCP Server Security Harness)

Guía operativa y controles de seguridad **OWASP `MCP03:2025` / MITRE ATLAS `AML.T0010`** para `treborzenemij7/mcp-conector` (Express 5 + `@modelcontextprotocol/sdk`).

## 1. Controles Obligatorios de Seguridad MCP

1. **Sin exposición sin autenticar en `0.0.0.0`:** Vincula el servidor en `127.0.0.1` en desarrollo local y exige autenticación (Bearer/OAuth) + allowlist explícito de orígenes CORS antes de exponer cualquier endpoint HTTP/Streamable HTTP.
2. **Anti Tool Poisoning y Rug Pulls (`auditing-mcp-servers-for-tool-poisoning`):** Mantén las descripciones de tools cortas, literales y sin instrucciones ocultas al modelo; fija hashes de esquemas de tools en cada release.
3. **Defensa SSRF (`AML.T0053`):** Toda herramienta que consulte URLs debe validar esquema `https://` y bloquear rangos internos (`127.0.0.0/8`, `169.254.169.254`, `::1`, `file://`).
4. **Cero secretos en git o respuestas:** Protege `.env` y credenciales con Gitleaks; nunca imprimas secretos en logs ni en `tools/call`.

## 2. Antigravity Security Harness (`.agents/` — Nivel 2: Fase 1 Seguridad)

- **Gate `PreToolUse` (`.agents/hooks.json` + `.agents/scripts/security-guard.mjs`):** bloquea (`deny`) comandos destructivos, `git push --force`, instaladores `curl | bash` / `irm | iex`, lectura de `.env` y fuga de secretos; exige `force_ask` en cambios de permisos o nube.
- **Skills curadas (`.agents/skills/`):** `diagram-design` + 5 skills defensivas (destacando `auditing-mcp-servers-for-tool-poisoning` y `implementing-secret-scanning-with-gitleaks`).
- **Verification Gates:** Probar siempre en rojo el Security Gate antes de confiar en verde; no ocultar exit codes detrás de pipes (`cmd | head`).
- **Nota de higiene:** `node_modules/` fue añadido a `.gitignore`; limpiar los archivos previamente rastreados con `git rm -r --cached node_modules` en un PR dedicado cuando lo apruebes.
