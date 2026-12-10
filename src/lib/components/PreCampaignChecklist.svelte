<script lang="ts">
  import { onMount } from 'svelte';
  import { campaign } from '$lib/data/campaign';

  // 静的HTMLでは表示せず、ブラウザの現在時刻で判定する。
  let visible = $state(false);
  const start = Date.parse(campaign.campaignStartAt);
  onMount(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    function refresh() {
      if (timer !== undefined) clearTimeout(timer);
      const remaining = start - Date.now();
      visible = remaining > 0;
      if (visible) timer = setTimeout(refresh, Math.min(remaining, 60_000));
    }
    refresh();
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('focus', refresh);
    return () => {
      if (timer !== undefined) clearTimeout(timer);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('focus', refresh);
    };
  });
</script>

{#if visible}
  <section class="section-shell preparation-card" aria-labelledby="prep-title">
    <div class="prep-heading">
      <p class="eyebrow">BEFORE START · 12/11 0:00</p>
      <h2 id="prep-title">キャンペーン開始までに、準備しておこう！</h2>
      <p>今のうちに確認しておくと、開始後すぐに応援できます。</p>
    </div>
    <ul class="prep-list">
      <li><label><input type="checkbox" /><span><strong>LINE MUSICアプリを更新</strong><small>アプリストアで最新版か確認。</small></span></label></li>
      <li><label><input type="checkbox" /><span><strong>LINE MUSICアプリのログイン状況を確認</strong><small>アプリを開いて、ログインできているかチェック。</small></span></label></li>
      <li><label><input type="checkbox" /><span><strong>20曲の再生を確認</strong><small>直近3か月以内に異なる20曲以上を再生し、ランキングの「お名前's Play TOP 50」が表示されるか確認。</small></span></label></li>
    </ul>
    <p class="friendly-note">キャンペーン対象曲の再生は、12月11日 0:00（日本時間）から。</p>
  </section>
{/if}
