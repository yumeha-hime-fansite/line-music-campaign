<script lang="ts">
  import { campaign } from '$lib/data/campaign';
</script>

<section class="content-section application-section" aria-labelledby="application-title">
  <div class="section-heading">
    <p class="eyebrow">REWARD</p>
    <h2 id="application-title">個人特典を狙う場合は、最後に応募があります</h2>
    <p>今回の個人再生数プレゼントは、対象回数に届いたあと、応募フォームから申請する形です。</p>
  </div>

  <div class="eligibility-card">
    <p class="eyebrow">応募資格</p>
    <h3>再生とあわせて、Xでも忘れずに</h3>
    <ol class="eligibility-list">
      <li><strong>ASFIDARecordsと夢羽ヒメさんの両方をフォロー</strong>
        <div class="eligibility-links">
          <a href={campaign.labelXUrl} target="_blank" rel="noopener noreferrer">ASFIDARecords ↗</a>
          <a href={campaign.artistXUrl} target="_blank" rel="noopener noreferrer">夢羽ヒメ ↗</a>
        </div>
      </li>
      <li><strong>公式キャンペーン告知ポストをリポスト（RP）</strong>
        <div class="eligibility-links"><a href={campaign.officialCampaignUrl} target="_blank" rel="noopener noreferrer">対象ポストを開く ↗</a></div>
      </li>
    </ol>
    <p class="friendly-note">個人特典に応募する場合は、上記2つの応募資格も満たしてください。</p>
  </div>

  <ol class="application-flow">
    <li><span>1</span><strong>目標の回数まで再生</strong></li>
    <li><span>2</span><strong>LINE MUSICの「ランキング」で回数を確認</strong></li>
    <li><span>3</span><strong>指定画面をスクリーンショット</strong></li>
    <li><span>4</span><strong>Googleフォームから送信</strong></li>
  </ol>

  {#if campaign.applicationDeadline}
    <p class="deadline">応募締切：<strong>{campaign.applicationDeadline}</strong></p>
  {/if}

  <p class="friendly-note">※ランキング表示は直近3か月の再生曲数などによって異なります。応募前に公式案内の条件をご確認ください。</p>
  {#if campaign.applicationUrl}
    <a class="secondary-cta" href={campaign.applicationUrl} target="_blank" rel="noopener noreferrer" data-cta="application">🎁 応募フォームを開く</a>
  {:else}
    <p class="friendly-note">応募フォームへの直リンクは確認中です。<a href={campaign.officialCampaignUrl} target="_blank" rel="noopener noreferrer">公式キャンペーン告知ポスト</a>に掲載された今回の応募フォームをご利用ください。</p>
  {/if}
</section>
