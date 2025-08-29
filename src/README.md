# Player de Vídeo com Playlist (TypeScript + POO)

## Descrição do Projeto
Este projeto implementa um player de vídeo usando **TypeScript** e **POO** (Programação Orientada a Objetos).  
O player suporta:

- Vídeos normais e anúncios (`AdVideo`)
- Playlist com navegação (próximo, anterior)
- Shuffle e loop
- Histórico de reprodução
- Exibição de informações de cada vídeo (`info()`)

### Pilares de POO aplicados

- **Abstração:** classes `Video`, `Playlist`, `Player`, interfaces `Playable` e `Describable`.
- **Encapsulamento:** atributos privados/protegidos (`currentTime`, `_views`, etc.) e getters/setters.
- **Herança:** `AdVideo` estende `Video`.
- **Polimorfismo:** métodos `play()` e `info()` sobrescritos em subclasses com comportamento diferente.

---

## Estrutura do Projeto
 

 ### como rodar


npm init -y
npm install typescript --save-dev
npx tsc --init
npx tsc
npm start