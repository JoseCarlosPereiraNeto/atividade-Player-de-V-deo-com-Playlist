import { Video } from './Video';
import { AdVideo } from './AdVideo';
import { Playlist } from './Playlist';
import { Player } from './Player';

const video1 = new Video("v1", "Aprendendo TS", 300, "Prof. Oliviero");
const ad = new AdVideo("a1", "Promo Tech", 30, "AdsCo", "TechBrand");
const video2 = new Video("v2", "OO em JS/TS", 420, "Prof. Maria");

const playlist = new Playlist();
playlist.add(ad);
playlist.add(video1);
playlist.add(video2);

const player = new Player(playlist);
player.setLoop(true);
player.setShuffle(true);

player.play();
player.next();
player.next();
player.previous();
player.info();
player.showHistory();