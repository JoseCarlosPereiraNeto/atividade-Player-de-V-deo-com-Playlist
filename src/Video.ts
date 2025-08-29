export class Video {
  private _views = 0;

  constructor(
    public id: string,
    private _title: string,
    private _duration: number,
    private _author: string
  ) {}

  get title() { return this._title; }
  set title(t: string) { if (t.trim()) this._title = t; }
  get duration() { return this._duration; }
  get author() { return this._author; }
  get views() { return this._views; }

  protected addView() { this._views++; }

  play() { this.addView(); console.log(` ${this.title}`); }
  pause() { console.log(` ${this.title}`); }
  stop() { console.log(` ${this.title}`); }
  info() { return `[Video] ${this.title} (${this.duration}s) - ${this.author}, Views: ${this.views}`; }
}
