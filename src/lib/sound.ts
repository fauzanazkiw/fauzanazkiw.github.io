// Tiny synthesised sound kit: every UI sound is a few oscillators shaped with an
// envelope, so it's ~1 KB and plays instantly. The background music is a single
// looped file in public/ (see the music section below).
//
// Usage: import { play } from '../lib/sound'; play('tap');
// Or declaratively: <button data-sound="tap">. Base.astro wires up the delegation.
import { href } from './base';

export type SoundName = 'tap' | 'copy' | 'toggle' | 'open' | 'close' | 'pick' | 'drop' | 'win' | 'intro' | 'hover' | 'deny';

const KEY = 'rd:sound';
let ctx: AudioContext | null = null;
let master: GainNode | null = null;

export function isMuted(): boolean {
  try { return localStorage.getItem(KEY) === 'off'; } catch { return false; }
}

export function setMuted(muted: boolean) {
  try { localStorage.setItem(KEY, muted ? 'off' : 'on'); } catch {}
  window.dispatchEvent(new CustomEvent('sound:change', { detail: { muted } }));
}

// Browsers refuse audio until the visitor has clicked, tapped or pressed a key.
// Until then nothing here touches AudioContext, so the console stays quiet.
let unlocked = false;
if (typeof window !== 'undefined') {
  const unlock = () => { unlocked = true; removeEventListener('pointerdown', unlock, true); removeEventListener('keydown', unlock, true); };
  addEventListener('pointerdown', unlock, true); addEventListener('keydown', unlock, true);
}

function audio(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!unlocked && !(navigator as any).userActivation?.hasBeenActive) return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.3;
    master.connect(ctx.destination);
  }
  return ctx;
}

// Run `fn` once the context is really running (resume is asynchronous, and notes
// scheduled before it finishes are lost). Afterwards, if no music is playing, put
// the context back to sleep so the tab does not show "playing audio" in silence.
let sleepTimer = 0;
function withAudio(fn: (c: AudioContext) => void) {
  const c = audio();
  if (!c) return;
  clearTimeout(sleepTimer);
  const run = () => {
    fn(c);
    sleepTimer = window.setTimeout(() => { if (!playing && c.state === 'running') c.suspend(); }, 2500);
  };
  if (c.state === 'running') run();
  else c.resume().then(run).catch(() => {});
}

function tone(freq: number, start: number, dur: number, opts: { type?: OscillatorType; gain?: number; to?: number } = {}) {
  const c = ctx;
  if (!c || !master) return;
  const t = c.currentTime + start;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = opts.type ?? 'sine';
  osc.frequency.setValueAtTime(freq, t);
  if (opts.to) osc.frequency.exponentialRampToValueAtTime(opts.to, t + dur);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(opts.gain ?? 0.6, t + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(master);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

const kit: Record<SoundName, () => void> = {
  tap: () => tone(1800, 0, 0.035, { type: 'triangle', gain: 0.35 }),
  toggle: () => { tone(520, 0, 0.06, { type: 'square', gain: 0.12 }); tone(780, 0.04, 0.07, { type: 'square', gain: 0.1 }); },
  open: () => tone(440, 0, 0.12, { to: 880, gain: 0.3 }),
  close: () => tone(880, 0, 0.1, { to: 440, gain: 0.25 }),
  copy: () => { tone(1046, 0, 0.12, { gain: 0.4 }); tone(1568, 0.07, 0.18, { gain: 0.35 }); },
  pick: () => tone(300, 0, 0.05, { type: 'triangle', gain: 0.4 }),
  drop: () => tone(180, 0, 0.09, { type: 'triangle', to: 120, gain: 0.5 }),
  win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.07, 0.25, { gain: 0.35 })),
  hover: () => tone(2300, 0, 0.025, { gain: 0.09 }),
  deny: () => { tone(233, 0, 0.11, { type: 'square', gain: 0.13 }); tone(174, 0.1, 0.2, { type: 'square', gain: 0.13 }); },
  intro: () => { tone(196, 0, 0.9, { gain: 0.25 }); tone(294, 0.12, 0.9, { gain: 0.2 }); tone(392, 0.24, 1.1, { gain: 0.18 }); },
};

export function play(name: SoundName) {
  if (isMuted()) return;
  try { withAudio(() => kit[name]?.()); } catch {}
}

// ───────── Music: a looped track from public/, controlled by the footer player.
const MUSIC_KEY = 'rd:music';
const MUSIC_SRC = href('/' + encodeURIComponent('The_Adams_-_Waiting_(mp3.pm).m4a'));
const MUSIC_VOLUME = 0.45;
let playing = false;
let musicEl: HTMLAudioElement | null = null;
let fade = 0;

function ensureMusic(): HTMLAudioElement | null {
  if (typeof window === 'undefined') return null;
  if (!musicEl) {
    musicEl = new Audio(MUSIC_SRC);
    musicEl.loop = true;
    musicEl.preload = 'none';
    musicEl.volume = 0;
  }
  return musicEl;
}

function fadeTo(el: HTMLAudioElement, to: number, ms: number, done?: () => void) {
  clearInterval(fade);
  const from = el.volume;
  const t0 = performance.now();
  fade = window.setInterval(() => {
    const p = Math.min(1, (performance.now() - t0) / ms);
    el.volume = from + (to - from) * p;
    if (p === 1) { clearInterval(fade); done?.(); }
  }, 30);
}

export function musicPlaying() { return playing; }

export function setMusic(on: boolean) {
  try { sessionStorage.setItem(MUSIC_KEY, on ? 'on' : 'off'); } catch {}
  if (on === playing) return;
  const el = ensureMusic();
  playing = on;
  if (on && el) {
    el.play().then(() => {
      if (playing) fadeTo(el, MUSIC_VOLUME, 400);
      else el.pause();
    }).catch(() => {
      playing = false;
      window.dispatchEvent(new CustomEvent('music:change', { detail: { playing } }));
    });
  } else if (el) {
    fadeTo(el, 0, 250, () => { if (!playing) el.pause(); });
    withAudio(() => {}); // restarts the idle timer, which now lets the context sleep
  }
  window.dispatchEvent(new CustomEvent('music:change', { detail: { playing } }));
}
/** If music was on before a page change, pick it up again on the first click or key (browsers need a gesture). */
export function resumeMusic() {
  let want = false;
  try { want = sessionStorage.getItem(MUSIC_KEY) === 'on'; } catch {}
  if (!want || playing) return;
  const go = () => { removeEventListener('pointerdown', go); removeEventListener('keydown', go); setMusic(true); };
  addEventListener('pointerdown', go); addEventListener('keydown', go);
}
