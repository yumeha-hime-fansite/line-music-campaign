<script lang="ts">
  import { campaign } from '$lib/data/campaign';

  let {
    label = `LINE MUSICで${campaign.songTitle}を聴く`,
    placement = 'unknown',
    compact = false
  }: {
    label?: string;
    placement?: string;
    compact?: boolean;
  } = $props();

</script>

{#if campaign.songUrl}
  <a
    class:compact
    class="play-cta"
    href={campaign.songUrl}
    target="_blank"
    rel="noopener noreferrer"
    data-cta={placement}
    aria-label={label}
  >
    <span aria-hidden="true">♪</span>
    <span>{label}</span>
  </a>
{:else}
  <button type="button" class:compact class="play-cta disabled" disabled style="border: 0; font: inherit; font-weight: 800;">
    <span aria-hidden="true">♪</span>
    <span>LINE MUSICで聴く（公開後反映）</span>
  </button>
{/if}
