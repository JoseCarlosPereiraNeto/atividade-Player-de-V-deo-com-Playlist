# Player de Vídeo com Playlist (TypeScript + POO)

Este projeto é um **player de vídeo em TypeScript**, usando conceitos de Programação Orientada a Objetos (POO).

## Estrutura do Projeto

- `Video.ts`: classe base para vídeos normais.
- `AdVideo.ts`: subclasse de `Video` para anúncios.
- `Playlist.ts`: gerencia vídeos e índices.
- `Player.ts`: toca vídeos, controla loop, shuffle e histórico.
- `main.ts`: simula o uso do player.

## Como Executar

1. Instale Node.js e TypeScript:
```bash
npm install -g typescript ts-node