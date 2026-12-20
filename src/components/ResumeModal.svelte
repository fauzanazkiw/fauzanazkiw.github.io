<script lang="ts">
  // Resume opens in a native <dialog> viewer instead of navigating away.
  // Any element with [data-resume] opens it (the link keeps working without JS);
  // the command palette opens it with the 'resume:open' event.
  import { onMount } from 'svelte';
  import { href } from '../lib/base';

  let dialog: HTMLDialogElement | undefined = $state();
  let open = $state(false);
  const pdf = href('/resume.pdf');

  function show() {
    if (!dialog || open) return;
    dialog.showModal();
    open = true;
    document.documentElement.style.overflow = 'hidden';
  }

  function close() {
    dialog?.close();
  }

  function onClose() {
    open = false;
    document.documentElement.style.overflow = '';
  }

  function onBackdrop(e: MouseEvent) {
    if (e.target === dialog) close();
  }

  onMount(() => {
    const onClick = (e: MouseEvent) => {
      const trigger = (e.target as Element | null)?.closest?.('[data-resume]');
      if (!trigger) return;
      e.preventDefault();
      show();
    };
    const openEvent = () => show();
    document.addEventListener('click', onClick);
    window.addEventListener('resume:open', openEvent);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('resume:open', openEvent);
      document.documentElement.style.overflow = '';
    };
  });
</script>

<dialog bind:this={dialog} class="viewer" aria-labelledby="resume-title" onclose={onClose} onclick={onBackdrop}>
  {#if open}
    <h2 id="resume-title" class="sr-only">Resume</h2>
    <iframe src={`${pdf}#view=FitH`} title="Azki Fauzan Firdaus — Resume"></iframe>
    <div class="bar">
      <a class="pill" href={pdf} download="Azki Fauzan Firdaus - Resume.pdf" data-sound="tap">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 19.5h14"/></svg>
        Download PDF
      </a>
      <button class="pill round" type="button" aria-label="Close resume" onclick={close} data-sound="tap">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M17 7 7 17M7 7l10 10"/></svg>
      </button>
    </div>
  {/if}
</dialog>

<style>
  dialog.viewer {
    position: fixed; inset: 0; margin: auto;
    width: min(880px, calc(100vw - 24px)); height: min(88dvh, 1180px);
    max-width: none; max-height: none;
    padding: 0; border: 0; border-radius: 14px; overflow: hidden;
    background: var(--surface); color: var(--ink);
    box-shadow: 0 30px 80px -20px rgb(0 0 0 / 0.65);
  }
  dialog.viewer[open] { display: flex; flex-direction: column; }
  dialog.viewer::backdrop { background: rgb(0 0 0 / 0.62); backdrop-filter: blur(5px); }
  dialog.viewer iframe { flex: 1; width: 100%; height: 100%; border: 0; background: #fff; }
  .bar {
    position: absolute; left: 50%; bottom: 16px; translate: -50% 0;
    display: flex; align-items: center; gap: 8px;
  }
  .bar .pill { box-shadow: var(--shadow); }
  .bar .round { width: 36px; height: 36px; padding: 0; justify-content: center; }
  @media (max-width: 760px) {
    dialog.viewer { width: calc(100vw - 16px); height: calc(100dvh - 96px); }
  }
</style>
