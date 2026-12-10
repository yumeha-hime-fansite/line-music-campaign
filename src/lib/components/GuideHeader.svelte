<script lang="ts">
  import { base } from '$app/paths';
  import { page } from '$app/state';
  import { onMount } from 'svelte';
  import { campaign } from '$lib/data/campaign';
  import DevelopmentBanner from './DevelopmentBanner.svelte';
  import CompactQuickNav from './CompactQuickNav.svelte';

  const basicItems = [
    { label: '3ステップ', href: '#steps-title' },
    { label: '特典', href: '#campaign-title' },
    { label: 'はじめ方', href: '#beginner-title' },
    { label: '再生回数', href: '#count-title' },
    { label: '再生のポイント', href: '#rules-title' },
    { label: '応募', href: '#application-title' },
    { label: 'FAQ', href: '#faq-title' },
    { label: 'もう少し応援', href: '#more-play-teaser-title' }
  ];
  const moreItems = [
    { label: 'まず1台', href: '#stable-title' },
    { label: '再生数の目安', href: '#calculator-section' },
    { label: '余っている端末', href: '#device-title' },
    { label: '止まってない？', href: '#watch-title' },
    { label: 'PC利用', href: '#emulator-title' }
  ];
  let more = $derived(page.route.id === '/more-play');
  let header: HTMLElement;
  onMount(() => {
    const update = () => {
      document.documentElement.style.setProperty('--header-height', header.offsetHeight + 'px');
    };
    const observer = new ResizeObserver(update);
    observer.observe(header);
    update();
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty('--header-height');
    };
  });
</script>

<header class="guide-header" bind:this={header}>
  <DevelopmentBanner />
  <div class="guide-header-inner">
    <a class="guide-brand" href={`${base}/`}>
      {campaign.artistName} <strong>「{campaign.songTitle}」</strong> 応援ガイド
      <small>LINE MUSIC 再生キャンペーン参加ガイド</small>
    </a>
    <nav class="guide-tabs" aria-label="ガイド切り替え">
      <a href={`${base}/`} class:current={!more} aria-current={!more ? 'page' : undefined}>基本の参加ガイド</a>
      <a href={`${base}/more-play/`} class:current={more} aria-current={more ? 'page' : undefined}>もう少し聴くガイド</a>
    </nav>
  </div>
  <div class="guide-section-nav">
    {#key more}
      <CompactQuickNav label={more ? '気になるところへ' : '知りたいところへ'} ariaLabel="ページ内の案内" items={more ? moreItems : basicItems} />
    {/key}
  </div>
</header>
