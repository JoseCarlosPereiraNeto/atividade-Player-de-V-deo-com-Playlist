import { Video } from './Video';

export class Playlist {
  private videos: Video[] = [];
  private index = 0;

  add(v: Video) { this.videos.push(v); }
  current() { return this.videos[this.index] ?? null; }
  size() { return this.videos.length; }
  setIndex(i: number) { if (i >= 0 && i < this.videos.length) this.index = i; }
  getIndex() { return this.index; }
}
