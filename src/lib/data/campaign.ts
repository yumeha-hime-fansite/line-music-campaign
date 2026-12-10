export type Reward = {
  plays?: number;
  title: string;
  description?: string;
};

export type Milestone = {
  plays: number;
  title: string;
  description: string;
};

export const campaign = {
  artistName: '夢羽ヒメ',
  songTitle: '深愛(cover)',
  campaignPeriod: '2027年1月19日',
  campaignPeriodDisplay: '2026年12月11日〜2027年1月19日',

  // キャンペーン時刻は日本時間。曲の長さは仮置きで5分。配信版確認後に秒数を修正する。
  campaignStartAt: '2026-12-11T00:00:00+09:00',
  campaignEndDate: '2027-01-19',
  songDurationSeconds: 300,
  songDurationProvisional: true,

  // 以下3つは今回の公式リンク確認後に設定。過去の楽曲・応募先へ誤誘導しない。
  // LINE MUSICの対象曲直リンクは公開後反映。
  songUrl: '',
  storeUrl: 'https://linkco.re/gGUnCa0E',
  officialCampaignUrl: 'https://x.com/ASFIDA_Records/status/2130860066056143179',
  applicationUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSefMMLt7qB22sMB8Lgyx5AO3LAnKyi39O-mgj3SYgPpOBgyyQ/viewform',
  labelXUrl: 'https://x.com/ASFIDA_Records',
  artistXUrl: 'https://x.com/hime_yumeha',
  applicationDeadline: '2027年1月22日 23:59',

  // 画像登録後に /images/shinai_individual.jpg を設定
  individualCampaignImage: '',
  // 画像登録後に /images/shinai_total.jpg を設定
  totalCampaignImage: '',

  individualRewards: [
    { plays: 1_000, title: 'ジャケットデザインステッカー' },
    { plays: 5_000, title: 'ジャケットデザイン缶バッジ' },
    { plays: 7_000, title: 'おまもりアクキー' },
    { plays: 9_999, title: 'コンプリート記念カード♡' }
  ] satisfies Reward[],

  totalMilestones: [
    {
      plays: 100_000,
      title: 'オリジナルMV公開決定！',
      description: '総再生10万回達成で、オリジナルMVの公開が決定します。'
    },
    {
      plays: 300_000,
      title: '新配信OP＆ED動画 制作決定！',
      description: '総再生30万回達成で、新配信OP＆ED動画の制作が決定します。'
    }
  ] satisfies Milestone[],

  ogImage: ''
};
