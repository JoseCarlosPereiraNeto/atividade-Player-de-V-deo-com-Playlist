import { Playlist } from './Playlist';
import { Video } from './Video';

export class Player {
  private loop = false;
  private shuffle = false;
  private order: number[] = [];
  private pos = 0;
  private history: string[] = [];

  constructor(private playlist: Playlist) {}

  setLoop(on: boolean) { this.loop = on; }
  setShuffle(on: boolean) { this.shuffle = on; this.shuffle ? this.buildOrder() : (this.order = [], this.pos = 0); }

  private buildOrder() {
    this.order = Array.from({ length: this.playlist.size() }, (_, i) => i);
    for (let i = this.order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.order[i], this.order[j]] = [this.order[j], this.order[i]];
    }
    this.pos = 0;
  }

  private current(): Video | null {
    if (this.shuffle && this.order.length) this.playlist.setIndex(this.order[this.pos]);
    return this.playlist.current();
  }

  private record(v: Video | null) { if (!v) return; this.history.push(v.title); if (this.history.length > 50) this.history.shift(); }

  play() { const v = this.current(); if (!v) return console.log("Playlist vazia"); v.play(); this.record(v); }
  pause() { this.playlist.current()?.pause(); }
  stop() { this.playlist.current()?.stop(); }

  next() {
    if (!this.playlist.size()) return console.log("Playlist vazia");
    if (this.shuffle) { this.pos++; if (this.pos >= this.order.length) this.loop ? this.buildOrder() : (this.pos--, console.log("Fim da playlist")); }
    else { const next = this.playlist.getIndex() + 1; if (next < this.playlist.size()) this.playlist.setIndex(next); else if (this.loop) this.playlist.setIndex(0); else return console.log("Último vídeo"); }
    this.play();
  }

  previous() {
    if (!this.playlist.size()) return console.log("Playlist vazia");
    if (this.shuffle) { this.pos--; if (this.pos < 0) this.loop ? (this.buildOrder(), this.pos = this.order.length - 1) : (this.pos = 0, console.log("Início da playlist")); }
    else { const prev = this.playlist.getIndex() - 1; if (prev >= 0) this.playlist.setIndex(prev); else if (this.loop) this.playlist.setIndex(this.playlist.size() - 1); else return console.log("Primeiro vídeo"); }
    this.play();
  }

  showHistory() { console.log("Histórico:", this.history.join(", ")); }
  info() { console.log(this.playlist.current()?.info()); }
}

