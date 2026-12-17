import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadTitleFont } from "@remotion/google-fonts/LilitaOne";

const font = loadFont("normal", { weights: ["600", "800"], subsets: ["latin"] });
export const FONT = font.fontFamily;
export const fontReady = font.waitUntilDone;
// Font judul cover, mengikuti gaya konten Nocola.
export const TITLE_FONT = loadTitleFont("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;

export const VIDEO = { width: 1080, height: 1920, fps: 30 };

// Area aman Reels/TikTok: di luar ini tertutup nama akun dan tombol aplikasi.
export const SAFE = { top: 250, left: 84, right: 150, bottom: 420 };

export const COLORS = {
  nightTop: "#070d1f",
  nightBottom: "#1b2c57",
  dayTop: "#f7c9a0",
  dayBottom: "#fbeede",
  brandTop: "#e9f7f4",
  brandBottom: "#bfe6df",
  ink: "#0b1430",
  white: "#f6f8ff",
  flux: "#16d3b4",
  fluxDeep: "#067a6b",
  warn: "#ffb02e",
  danger: "#ff3b3b",
  machine: "#dfe5ef",
  steel: "#8793a8",
  dark: "#232c42",
  floor: "#5c6a88",
  wall: "#7482a0",
  // Diambil dari cover konten Nocola sebelumnya.
  coverCyan: "#00c0dc",
  coverTint: "#46aec0",
};

// seconds = durasi tanpa rekaman; minSeconds = batas bawah kalau rekamannya pendek.
export const SCENES = [
  { id: "01", seconds: 3, minSeconds: 2.6 },
  { id: "02", seconds: 4, minSeconds: 2.8 },
  { id: "03", seconds: 3, minSeconds: 2.4 },
  { id: "04", seconds: 2.5, minSeconds: 2.4 },
  { id: "05", seconds: 6, minSeconds: 5.4 },
  { id: "06", seconds: 4, minSeconds: 3.2 },
  { id: "07", seconds: 3.5, minSeconds: 3.2 },
  { id: "08", seconds: 4, minSeconds: 4 },
];

// Jeda setelah narator selesai, sebelum pindah scene.
export const VO_TAIL_SECONDS = 0.3;

// *kata* = kata yang diberi warna penekanan.
export const TEXT = {
  s1: "Jam 2 pagi. Mesin mulai *panas.*",
  s2: "*Tidak ada* yang tahu.",
  s3: "Paginya, produksi *berhenti.*",
  s4: "Putar ulang. Kali ini ada *Flux.*",
  s5a: "*fluxBox* membaca data mesin",
  s5b: "Dikirim lewat 4G, cadangannya *WiFi*",
  s5c: "Terpantau di *satu layar*",
  s6: "Lewat batas? Alarm *masuk ke HP.*",
  s7: "Masalah ketahuan *sebelum* jadi kerusakan besar.",
  tagline: "We Talk Internet of Things",
  cta: "Konsultasi Sekarang",
  url: "flux.id",
  notifTitle: "Alarm mesin",
  notifBody: "Suhu mesin melewati batas",
  illustration: "ilustrasi",
};

export const VOLUME = { voice: 1, music: 0.5, musicUnderVoice: 0.16, sfx: 0.42 };

// Path relatif terhadap public/, pakai "/" walau nama folder ada spasi.
export const LOGO = {
  flux: "logo flux/logo-flux-putih-2048x782.png",
  nocola: "logo nocola/Nocola-2025-Logo-Style-2-wh.png",
};
export const WEB = "www.nocola.co.id";
// Cover judul di awal video; durasi dalam frame (30 = 1 detik), memudar di frame terakhir.
export const COVER = { title: "Satpam mesin 24/7\nTanpa tidur!", subtitle: "Rahasia IoT bikin pabrik anti error", frames: 30, fade: 8 };
