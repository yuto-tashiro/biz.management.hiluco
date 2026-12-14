export interface NavItem {
  href: string;
  label: string;
}

/**
 * ヘッダー（デスクトップ）に常時表示するもの。
 * 主軸は「始める・伸ばす・直す・続ける」の4つの入口（src/data/journeys.ts）。
 */
export const PRIMARY_NAV: NavItem[] = [
  { href: '/diagnosis/', label: '診断' },
  { href: '/phases/0-1/', label: '始める' },
  { href: '/phases/1-10/', label: '伸ばす' },
  { href: '/symptoms/', label: '直す' },
  { href: '/phases/10-100/', label: '続ける' },
  { href: '/lessons/', label: '講座' },
  { href: '/worksheets/', label: 'ワーク' },
  { href: '/search/', label: '検索' },
];

/**
 * モバイルメニューとフッターで使うグループ。
 * 「入口を選ぶ → 学んで手を動かす → 深める・調べる」の順に並べる。
 */
export const NAV_GROUPS: { label: string; items: NavItem[] }[] = [
  {
    label: '入口を選ぶ',
    items: [
      { href: '/start/', label: 'はじめに（使い方）' },
      { href: '/diagnosis/', label: '現在地を診断する' },
      { href: '/phases/0-1/', label: '始める（0→1）' },
      { href: '/phases/1-10/', label: '伸ばす（1→10）' },
      { href: '/symptoms/', label: '直す（悩みから）' },
      { href: '/phases/10-100/', label: '続ける（10→100）' },
    ],
  },
  {
    label: '学んで手を動かす',
    items: [
      { href: '/lessons/', label: '講座一覧（12講座）' },
      { href: '/worksheets/', label: 'ワークシート' },
      { href: '/plan-90/', label: '90日で事業を動かす' },
      { href: '/cases/', label: 'ケース' },
    ],
  },
  {
    label: '深める・調べる',
    items: [
      { href: '/phases/', label: '3つのフェーズを比べる' },
      { href: '/loops/', label: '8つの経営ループ' },
      { href: '/themes/', label: '横断テーマ' },
      { href: '/library/', label: '文献ライブラリ' },
      { href: '/glossary/', label: '用語集' },
      { href: '/search/', label: 'サイト内検索' },
    ],
  },
  {
    label: 'このサイトについて',
    items: [{ href: '/about/', label: '根拠と運営方針' }],
  },
];
