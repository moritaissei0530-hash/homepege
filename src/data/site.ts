/**
 * サイト全体で使う会社情報。
 * ここを書き換えるだけで、ヘッダー・フッター・会社概要・お問い合わせなど全ページに反映されます。
 *
 * 「【仮】」コメントの付いた項目はダミーデータです。公開前に必ず差し替えてください。
 */
export const company = {
  name: '株式会社LEKAS',
  nameEn: 'LEKAS Inc.',
  established: '2026年9月10日',

  postalCode: '〒104-0061', // 【仮】銀座の郵便番号は丁目で異なるため要確認
  address: '東京都中央区銀座0丁目0番0号 ダミービル5F', // 【仮】番地・ビル名
  representative: '山田 太郎', // 【仮】代表者名
  representativeTitle: '代表取締役', // 【仮】役職
  tel: '03-0000-0000', // 【仮】電話番号
  fax: '03-0000-0001', // 【仮】FAX（不要なら空文字にすると非表示）
  email: 'info@example.com', // 【仮】メールアドレス
  hours: '平日 9:00〜18:00（土日祝休み）', // 【仮】受付時間
  capital: '', // 【仮】資本金（空文字なら非表示）

  businessSummary:
    '法人向けOA機器・ネットワークセキュリティ機器（UTM・セキュリティスイッチ等）の販売・導入支援',
  businessItems: [
    'UTM（統合脅威管理）の導入・運用支援',
    'セキュリティスイッチの導入・ネットワーク構築',
    'OA機器導入支援（複合機・ビジネスフォン・社内インフラ）',
  ],
} as const;

/** tel: リンク用（ハイフンを除去） */
export const telHref = `tel:${company.tel.replace(/-/g, '')}`;
export const mailHref = `mailto:${company.email}`;

/** グローバルナビ */
export const nav = [
  { label: 'HOME', href: '/' },
  { label: '事業内容', href: '/business/' },
  { label: '選ばれる理由', href: '/#reason' },
  { label: '導入の流れ', href: '/#flow' },
  { label: 'よくある質問', href: '/#faq' },
  { label: 'お知らせ', href: '/#news' },
  { label: '会社概要', href: '/company/' },
];

/** お知らせ（【仮】ダミー記事） */
export const news = [
  { date: '2026.12.01', category: 'お知らせ', title: '年末年始休業のお知らせ（ダミー記事）' },
  { date: '2026.10.15', category: 'セキュリティ', title: '中小企業向けUTM導入相談会を開催します（ダミー記事）' },
  { date: '2026.09.10', category: 'お知らせ', title: '株式会社LEKASを設立しました' },
];
