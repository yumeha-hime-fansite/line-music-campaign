<script lang="ts">
  import { base } from '$app/paths';
  import { campaign } from '$lib/data/campaign';
  import PreCampaignChecklist from '$lib/components/PreCampaignChecklist.svelte';
  import Hero from '$lib/components/Hero.svelte';
  import Steps from '$lib/components/Steps.svelte';
  import CampaignInfo from '$lib/components/CampaignInfo.svelte';
  import BeginnerGuide from '$lib/components/BeginnerGuide.svelte';
  import PlayCountGuide from '$lib/components/PlayCountGuide.svelte';
  import CountRules from '$lib/components/CountRules.svelte';
  import FAQ from '$lib/components/FAQ.svelte';
  import Application from '$lib/components/Application.svelte';
  import FinalCTA from '$lib/components/FinalCTA.svelte';
  import PlayCTA from '$lib/components/PlayCTA.svelte';
  import MorePlayTeaser from '$lib/components/MorePlayTeaser.svelte';

  const siteOrigin = 'https://yumeha-hime-fansite.github.io';
  const canonicalUrl = `${siteOrigin}${base}/`;
  const ogImage = campaign.ogImage ? `${siteOrigin}${base}${campaign.ogImage}` : '';
</script>

<svelte:head>
  <title>{campaign.artistName}「{campaign.songTitle}」｜LINE MUSIC再生キャンペーン参加ガイド</title>
  <meta name="description" content={`${campaign.artistName}「${campaign.songTitle}」のLINE MUSIC再生キャンペーンに、初めてでも迷わず参加するためのファンによる非公式ガイド。`} />
  <link rel="canonical" href={canonicalUrl} />
  <meta property="og:title" content={`${campaign.artistName}「${campaign.songTitle}」｜LINE MUSIC再生キャンペーン`} />
  <meta property="og:description" content="難しそうに見える再生キャンペーンも、まずは1回聴くところから。" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content={canonicalUrl} />
  {#if ogImage}
    <meta property="og:image" content={`${ogImage}?v=20261211`} />
    <meta property="og:image:secure_url" content={`${ogImage}?v=20261211`} />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:alt" content={`${campaign.artistName} ${campaign.songTitle} LINE MUSIC再生キャンペーン`} />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content={`${ogImage}?v=20261211`} />
    <meta name="twitter:image:alt" content={`${campaign.artistName} ${campaign.songTitle} LINE MUSIC再生キャンペーン`} />
  {/if}
</svelte:head>

<main>
  <PreCampaignChecklist />
  <Hero />
  <Steps />
  <CampaignInfo />
  <BeginnerGuide />
  <PlayCountGuide />
  <CountRules />

  <section class="mid-cta content-section" aria-label="再生案内">
    <p>ここまで分かれば、もう準備OK。</p>
    <h2>難しく考えすぎず、まずはヒメさんの曲を楽しんでみよう。</h2>
    <PlayCTA label="LINE MUSICで再生する" placement="mid-play" />
  </section>

  <Application />
  <FAQ />
  <MorePlayTeaser />
  <FinalCTA />

  <footer class="site-footer">
    <p>
      このサイトはファンによる非公式の参加ガイドです。
      LINE MUSICおよびアーティスト・関係各所の公式サイトではありません。
      正式なキャンペーン条件は、公式案内をご確認ください。
    </p>

    <div class="footer-notes">
      <p>
        ※掲載しているキャンペーン画像等は、関係各所より掲載許可を得たものを使用しています。
        無断転載・二次利用はご遠慮ください。
      </p>
      <p>
        ※掲載されている画像等の著作権・肖像権その他の権利は、それぞれの権利者に帰属します。
      </p>
    </div>

    <p class="footer-contact">
      お問い合わせ：
      <a href="mailto:amagase.sui@gmail.com">amagase.sui@gmail.com</a>
    </p>
  </footer>
</main>

<div class="sticky-cta">
  <div class="sticky-cta-inner">
    <PlayCTA label="対象曲を聴く" placement="sticky-play" compact={true} />
    <a class="guide-switch" href={`${base}/more-play/`}>もう少し聴くガイド</a>
  </div>
</div>
