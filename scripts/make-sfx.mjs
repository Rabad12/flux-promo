// Membuat semua efek suara dari nol, jadi bebas lisensi. Jalankan: npm run sfx
import { mkdirSync, writeFileSync } from "node:fs";

const RATE = 44100;
const OUT = new URL("../public/audio/sfx/", import.meta.url);
mkdirSync(OUT, { recursive: true });

const TAU = Math.PI * 2;
let seed = 1;
const noise = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
const decay = (t, k) => Math.exp(-t * k);

// fn(t, phase) -> sampel; phase(hz) menjumlahkan frekuensi supaya nada bergeser mulus.
const make = (name, seconds, peak, fn) => {
  const n = Math.round(seconds * RATE);
  const phases = {};
  const phase = (key, hz) => (phases[key] = (phases[key] ?? 0) + (TAU * hz) / RATE);
  const s = Float32Array.from({ length: n }, (_, i) => fn(i / RATE, phase));
  let max = 0;
  for (const v of s) max = Math.max(max, Math.abs(v));
  const fade = Math.min(n / 2, RATE * 0.012);
  const buf = Buffer.alloc(44 + n * 2);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write("WAVEfmt ", 8);
  buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(RATE, 24); buf.writeUInt32LE(RATE * 2, 28);
  buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
  buf.write("data", 36); buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const edge = Math.min(1, i / fade, (n - 1 - i) / fade);
    buf.writeInt16LE(Math.round((s[i] / max) * peak * edge * 32767), 44 + i * 2);
  }
  writeFileSync(new URL(`${name}.wav`, OUT), buf);
};

const hum = (p, f) => Math.sin(p("a", f)) + 0.5 * Math.sin(p("b", f * 2.01)) + 0.22 * Math.sin(p("c", f * 4.02));
let low = 0;
const rumble = () => (low += (noise() - low) * 0.03);

make("hum", 14, 0.5, (t, p) => hum(p, 58) * (0.9 + 0.1 * Math.sin(t * 9)) + rumble() * 2);
make("hum-rise", 14, 0.6, (t, p) => hum(p, 58 + t * 16) * (0.85 + 0.15 * Math.sin(t * (14 + t * 3))) + rumble() * 2.5);
make("power-down", 1.6, 0.8, (t, p) => hum(p, 120 * decay(t, 1.7) + 18) * decay(t, 1.6) + rumble() * 3 * decay(t, 3));
make("rewind", 1.1, 0.5, (t, p) => (Math.sin(p("a", 300 + 1500 * t + 220 * Math.sin(t * 70))) + noise() * 0.35) * Math.sin((Math.PI * t) / 1.1));
make("power-up", 0.9, 0.6, (t, p) => (Math.sin(p("a", 260 + 620 * Math.min(1, t * 2.2))) + 0.4 * Math.sin(p("b", 520 + 1240 * Math.min(1, t * 2.2)))) * Math.min(1, t * 9) * decay(t, 3.2));
make("tick", 0.09, 0.5, (t, p) => Math.sin(p("a", 1900)) * decay(t, 75));
make("blip", 0.16, 0.5, (t, p) => Math.sin(p("a", t < 0.05 ? 880 : 1320)) * decay(t, 20));
make("signal-lost", 0.5, 0.5, (t, p) => Math.sin(p("a", t < 0.2 ? 420 : 280)) * (t % 0.2 < 0.15 ? 1 : 0));
make("signal-ok", 0.55, 0.5, (t, p) => Math.sin(p("a", t < 0.13 ? 660 : t < 0.26 ? 880 : 1175)) * decay(t % 0.13 + (t > 0.26 ? t - 0.26 : 0), 5));
make("chart", 0.7, 0.4, (t, p) => Math.sin(p("a", 420 + 700 * t)) * Math.sin((Math.PI * t) / 0.7));
make("notif", 1, 0.7, (t, p) => Math.sin(p("a", 1175)) * decay(t, 5) + (t > 0.16 ? Math.sin(p("b", 1568)) * decay(t - 0.16, 4) : 0));
make("buzz", 0.75, 0.5, (t, p) => (t % 0.4 < 0.28 ? Math.sign(Math.sin(p("a", 155))) * 0.5 + Math.sin(p("b", 78)) : 0));
make("success", 1.5, 0.6, (t, p) => [523, 659, 784, 1047].reduce((s, f, i) => s + (t > i * 0.09 ? Math.sin(p(i, f)) * decay(t - i * 0.09, 2.6) : 0), 0));

console.log("Efek suara tersimpan di public/audio/sfx");
