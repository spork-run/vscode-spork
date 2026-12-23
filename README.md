# Spork — Web & Media MCP Tools for VS Code

Automatically registers Spork's hosted OAuth 2.1 remote MCP server (`https://mcp.spork.run/mcp`) in VS Code via the native `mcpServerDefinitionProviders` API—no manual `mcp.json` editing required.

## Tools Included

- **Website Screenshot** (`screenshot_website`) — desktop, mobile, OG, full-page, banner/ad blocking
- **URL & Document to Markdown** (`url_to_markdown`) — JS-rendered webpages plus PDF, DOCX, XLSX, CSV
- **URL to Structured JSON** (`url_to_json`) — schema-validated extraction from live webpages
- **HTML / URL to PDF** (`html_to_pdf`) — print-ready Chromium PDFs with headers, footers, and `@page` CSS
- **Background Removal** (`remove_background`) — crisp BiRefNet cutouts with crop or solid/image backdrop
- **Image Transform & Upscale** (`image_transform`) — resize, convert (AVIF/WebP/PNG/JPEG), watermark, AI 2x upscale
- **Audio Transcription** (`transcribe_audio`) — zero-retention Whisper Large v3 Turbo with SRT/VTT timestamps
- **FLUX.2 Image Generation** (`generate_image`) — fast `klein-4b`, HD `klein-9b`, Pro `dev`, reference edits

## Authentication & Privacy

- Uses VS Code's built-in **OAuth 2.1 + PKCE** flow (zero hardcoded secrets or plaintext keys stored by the extension).
- Every connection supports tool allowlists, per-call caps, and daily credit caps enforced server-side.
- Want to test before creating an account? Run **Spork: Use Keyless Sandbox MCP (/try)** from the Command Palette for 10 free credits/week at `https://mcp.spork.run/try`.
- New accounts include **1,000 free trial credits** (no card required); failures and anti-bot challenges are automatically refunded.

## Commands

- `Spork: Use Hosted OAuth MCP (/mcp)`
- `Spork: Use Keyless Sandbox MCP (/try)`
- `Spork: Open Dashboard & Credit Balance`
- `Spork: Open MCP Documentation`

## Links

- Setup Guide: https://spork.run/agents/vscode
- Website & Pricing: https://spork.run/pricing
- Source Code: https://github.com/spork-run/vscode-spork
- Privacy Policy: https://spork.run/legal/privacy

## License

MIT
