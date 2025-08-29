import { Video } from './Video';

export class AdVideo extends Video {
  constructor(id: string, title: string, duration: number, author: string, public advertiser: string) {
    super(id, title, duration, author);
  }

  play() { this['addView'](); console.log(` Ad: ${this.advertiser} — ${this.title}`); }
  info() { return `[Ad] ${this.title} - ${this.advertiser}`; }
}

