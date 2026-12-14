import type { PhaseId } from './taxonomy';

/**
 * サイトの主軸となる4つの入口（HILUCO Methods と共通）。
 * 始める・伸ばす・続ける は3つのフェーズに対応し、直す は全フェーズを横断する。
 * ナビゲーション・トップ・講座一覧・診断結果は、すべてこの定義を参照する。
 */
export type JourneyId = 'start' | 'grow' | 'fix' | 'sustain';

export interface Journey {
  id: JourneyId;
  title: string;
  analogy: string;
  /** 対応するフェーズ。直す は全フェーズ横断なので null */
  phase: PhaseId | null;
  label: string;
  href: string;
  linkLabel: string;
  description: string;
  /** こんなときに選ぶ（はじめに・トップの案内に使う） */
  when: string;
}

export const JOURNEYS: Journey[] = [
  {
    id: 'start',
    title: '始める',
    analogy: '誕生・成長',
    phase: '0-1',
    label: '0→1｜探索',
    href: '/phases/0-1/',
    linkLabel: '始めるガイドへ',
    description: '手持ちの資源で小さく試し、最初の継続顧客をつくる。',
    when: 'これから事業を始める／新しいサービスを試したい',
  },
  {
    id: 'grow',
    title: '伸ばす',
    analogy: 'トレーニング',
    phase: '1-10',
    label: '1→10｜再現',
    href: '/phases/1-10/',
    linkLabel: '伸ばすガイドへ',
    description: '伸びる理由を説明でき、自分以外でも再現できる形にする。',
    when: '顧客はいるが、自分しか提供できない／伸び方が読めない',
  },
  {
    id: 'fix',
    title: '直す',
    analogy: 'リハビリテーション',
    phase: null,
    label: '全フェーズ｜悩みから',
    href: '/symptoms/',
    linkLabel: '悩みから見立てる',
    description: '成長の途中で出た不具合を、見立てと実践で立て直す。',
    when: '具体的な悩みや、うまくいかない感覚がある',
  },
  {
    id: 'sustain',
    title: '続ける',
    analogy: '予防・ケア・継承',
    phase: '10-100',
    label: '10→100｜組織化',
    href: '/phases/10-100/',
    linkLabel: '続けるガイドへ',
    description: '硬直化を防ぎ、次の事業と担い手を育てる。',
    when: '自分がいなくても続く形や、次の事業・継承を考えたい',
  },
];

export const JOURNEY_BY_ID = Object.fromEntries(JOURNEYS.map((j) => [j.id, j])) as Record<JourneyId, Journey>;

/** フェーズに対応する入口（始める・伸ばす・続ける） */
export const JOURNEY_BY_PHASE = Object.fromEntries(
  JOURNEYS.filter((j) => j.phase).map((j) => [j.phase, j]),
) as Record<PhaseId, Journey>;

/** 「始める（0→1）」のような短い表記 */
export const journeyPhaseLabel = (phase: PhaseId) => {
  const j = JOURNEY_BY_PHASE[phase];
  return `${j.title}（${phase.replace('-', '→')}）`;
};
