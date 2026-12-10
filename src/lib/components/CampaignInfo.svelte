<script lang="ts">
  import { base } from '$app/paths';
  import { campaign } from '$lib/data/campaign';
  import PlayCTA from './PlayCTA.svelte';

  const individualImage = campaign.individualCampaignImage ? `${base}${campaign.individualCampaignImage}` : '';
  const totalImage = campaign.totalCampaignImage ? `${base}${campaign.totalCampaignImage}` : '';
  const formatPlays = (plays: number) => `${Math.floor(plays / 10_000)}万再生`;
</script>

<section class="content-section campaign-section" aria-labelledby="campaign-title">
  <div class="section-heading">
    <p class="eyebrow">CAMPAIGN</p>
    <h2 id="campaign-title">今回のキャンペーン</h2>
    <p><strong>{campaign.songTitle}</strong> を聴くと、今回の再生キャンペーンの応援につながります。</p>
  </div>

  <div class="campaign-grid">
    <article class="campaign-card reward-card">
      <div class="card-kicker">🎁 個人再生数でもらえる特典</div>
      {#if individualImage}
        <img class="campaign-image" src={individualImage} alt={`${campaign.songTitle}の個人再生キャンペーン案内。応募条件と特典の画像`} onerror={(event) => { event.currentTarget.hidden = true; }} loading="lazy" />
      {/if}
      <div class="reward-list">
        {#each campaign.individualRewards as reward}
          <div class="reward-item">
            {#if reward.plays}
              <strong class="reward-plays">{reward.plays.toLocaleString()}回</strong>
            {/if}
            <div>
              <h3>{reward.title}</h3>
              {#if reward.description}<p>{reward.description}</p>{/if}
              {#if reward.plays}<span class="reward-level" aria-hidden="true"><span style:width={`${Math.min(100, reward.plays / 9999 * 100)}%`}></span></span>{/if}
            </div>
          </div>
        {/each}
      </div>
      <p class="friendly-note">特典の回数まで届かなくても、その再生は総再生数の応援になります。</p>
      <p class="friendly-note">個人特典の応募には、Xの両アカウントのフォローと公式告知のRPも必要です。<a href="#application-title">応募資格を確認する ↓</a></p>
    </article>

    <article class="campaign-card milestone-card">
      <div class="card-kicker">🌟 総再生数で解放される特典</div>
      {#if totalImage}
        <img class="campaign-image" src={totalImage} alt={`${campaign.songTitle}の総再生数企画。10万・30万回の特典案内`} onerror={(event) => { event.currentTarget.hidden = true; }} loading="lazy" />
      {/if}
      <ol class="milestone-list">
        {#each campaign.totalMilestones as milestone, index}
          <li>
            <div class="milestone-badge">{index + 1}</div>
            <div>
              <strong>{formatPlays(milestone.plays)}</strong>
              <h3>{milestone.title}</h3>
              <p>{milestone.description}</p>
            </div>
          </li>
        {/each}
      </ol>
      <p class="friendly-note">キャンペーン期間：{campaign.campaignPeriodDisplay}（総再生数企画の画像は開始年の表記に誤りがあります）。</p>
      <p class="friendly-note">10万・30万回は、参加しているみんなの合計です。1人で目指す数字ではありません。</p>
    </article>
  </div>

  <PlayCTA label="対象曲を聴いてみる" placement="campaign-play" />
  {#if campaign.officialCampaignUrl}
    <a class="text-link" href={campaign.officialCampaignUrl} target="_blank" rel="noopener noreferrer">公式のキャンペーン案内を見る ↗</a>
  {:else}
    <a class="text-link" href={campaign.artistXUrl} target="_blank" rel="noopener noreferrer">キャンペーンの最新情報は夢羽ヒメさんの公式Xで確認 ↗</a>
  {/if}
</section>
