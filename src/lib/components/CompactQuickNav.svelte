<script lang="ts">
  import { onMount } from 'svelte';
  export type QuickNavItem = { label: string; href: string; };
  export let label = '気になるところへ';
  export let ariaLabel = 'ページ内の案内';
  export let items: QuickNavItem[] = [];
  let active = '';
  let nav: HTMLElement;
  onMount(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const offset = (document.querySelector('.guide-header')?.getBoundingClientRect().bottom ?? 0) + 24;
      let next = '';
      for (const item of items) {
        if (!item.href.startsWith('#')) continue;
        const el = document.getElementById(item.href.slice(1));
        if (el && el.getBoundingClientRect().top <= offset) next = item.href;
      }
      active = next;
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  });
</script>

<nav class="quick-nav" aria-label={ariaLabel} bind:this={nav}>
  <p class="quick-nav-label">{label}</p>
  <div class="quick-nav-items">
    {#each items as item}
      <a href={item.href} class:active={active === item.href} aria-current={active === item.href ? 'location' : undefined}>{item.label}</a>
    {/each}
  </div>
</nav>

<style>
  .quick-nav { min-width: 0; display: flex; align-items: center; gap: 8px; }
  .quick-nav-label { margin: 0; flex: 0 0 auto; color: var(--muted); font-size: .72rem; font-weight: 700; }
  .quick-nav-items { display: flex; gap: 6px; flex-wrap: wrap; min-width: 0; }
  .quick-nav-items a { min-height: 38px; display: inline-flex; align-items: center; justify-content: center; padding: 6px 12px; border: 1px solid var(--line); border-radius: 999px; background: var(--surface); color: var(--muted); font-size: .8rem; font-weight: 700; line-height: 1.2; text-decoration: none; white-space: nowrap; }
  .quick-nav-items a:hover { border-color: var(--lavender); color: var(--lavender-dark); }
  .quick-nav-items a.active { background: var(--lavender-dark); border-color: var(--lavender-dark); color: #fff; }
  .quick-nav-items a:focus-visible { outline: 2px solid var(--lavender-dark); outline-offset: 2px; }
  @media(max-width: 760px) {
    .quick-nav { display: block; }
    .quick-nav-label { font-size: .68rem; margin-bottom: 3px; }
    .quick-nav-items { flex-wrap: nowrap; overflow-x: auto; padding: 2px 3px 4px; scrollbar-width: none; -ms-overflow-style: none; }
    .quick-nav-items::-webkit-scrollbar { display: none; width: 0; height: 0; }
    .quick-nav-items a { flex: 0 0 auto; }
  }
</style>
