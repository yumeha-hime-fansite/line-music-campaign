<script lang="ts">
  import { campaign } from '$lib/data/campaign';
</script>

<section class="content-section" aria-labelledby="rules-title">
  <div class="section-heading">
    <p class="eyebrow">PLAYBACK</p>
    <h2 id="rules-title">迷ったら、まずこの3つ</h2>
    <p>自分が普段気をつけている、シンプルな再生のしかたです。</p>
  </div>

  <div class="safe-card">
    <ul>
      <li>{campaign.songUrl ? 'このページのボタンから対象曲を開く' : `LINE MUSICで「${campaign.artistName} ${campaign.songTitle}」を検索する`}</li>
      <li>LINE MUSICアプリで再生する</li>
      <li>最初から最後までフルで聴く</li>
    </ul>
    <p class="rules-note">まずはこの形で聴いてみるのが分かりやすいです。</p>
  </div>

  <style>
    .rules-note {
      margin: 18px 0 0;
      padding-top: 16px;
      border-top: 1px solid var(--line);
      color: var(--muted);
      font-weight: 800;
      text-align: center;
    }
  </style>
</section>
