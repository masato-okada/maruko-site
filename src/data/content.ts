export const company = {
  name: '丸幸商会',
  nameEn: 'MARUKO SHOKAI',
  tagline: 'プラント設計マネジメント・設計コンサルティング',
  address: '〒113-0000 東京都文京区本郷〇丁目〇番〇号',
  tel: '03-1234-5678',
  mail: 'info@example.co.jp',
  hours: '平日 9:00〜18:00',
  founded: '2025年12月',
  business: 'プラント設計マネジメント・設計コンサルティング・DX支援',
  representative: '代表取締役 丸田 秀幸',
};

export const nav = [
  { to: '/', label: 'トップページ', en: 'Home' },
  { to: '/company', label: '会社案内', en: 'Company' },
  { to: '/services', label: 'サービス', en: 'Services' },
  { to: '/projects', label: '実績紹介', en: 'Projects' },
  { to: '/news', label: 'お知らせ', en: 'News' },
  { to: '/contact', label: 'お問い合わせ', en: 'Contact' },
];

export type ServiceItem = { title: string; description: string };
export type ServiceGroup = {
  id: string;
  index: string;
  title: string;
  en: string;
  summary: string;
  items: ServiceItem[];
};

export const services: ServiceGroup[] = [
  {
    id: 'design-management',
    index: '01',
    title: '設計マネジメント',
    en: 'Design Management',
    summary:
      'プラント設計プロジェクト全体の進捗管理、品質管理、リスク管理を行い、プロジェクトの成功を導きます。設計チームの調整やステークホルダーとのコミュニケーションもサポートします。',
    items: [
      {
        title: '進捗管理・品質管理・リスク管理',
        description:
          'プロジェクト全体の進捗を適切に管理し、品質基準を維持しながら、リスクを早期に発見・対応することで、プロジェクトの成功を確実にします。',
      },
      {
        title: 'ベンダー調整',
        description:
          '複数のベンダーとの調整業務を代行し、設計の整合性を確保します。技術的な課題の解決やスケジュール調整など、円滑なプロジェクト進行をサポートします。',
      },
      {
        title: '図書レビュー',
        description:
          '設計図書のレビューを行い、品質確保とリスクの早期発見を支援します。技術的な観点から詳細なチェックを行い、プロジェクトの品質向上に貢献します。',
      },
      {
        title: '設計チーム調整',
        description:
          '設計チーム内のコミュニケーションを円滑にし、情報共有と意思決定を効率化します。ステークホルダーとの調整もサポートします。',
      },
    ],
  },
  {
    id: 'design-consulting',
    index: '02',
    title: '設計コンサルティング',
    en: 'Design Consulting',
    summary:
      '設計プロセスの最適化、設計品質の向上、コスト削減のための提案など、お客様の課題解決をサポートします。豊富な経験と知識を活かしたコンサルティングサービスを提供します。',
    items: [
      {
        title: '設計プロセス最適化',
        description: '既存の設計プロセスを分析し、効率化と品質向上のための最適なプロセスを提案・実装します。',
      },
      {
        title: '設計品質向上支援',
        description: '設計品質の評価基準の策定、品質管理体制の構築、継続的な品質改善をサポートします。',
      },
      {
        title: 'コスト削減提案',
        description:
          '設計段階でのコスト最適化を提案し、材料選定や設計手法の改善により、プロジェクト全体のコスト削減を実現します。',
      },
      {
        title: '技術コンサルティング',
        description: '技術的な課題に対する専門的なアドバイスを提供し、最適な解決策を提案します。',
      },
    ],
  },
  {
    id: 'dx-support',
    index: '03',
    title: 'DX・AI活用支援',
    en: 'DX & AI Support',
    summary:
      '設計業務のデジタル化を推進し、ワークフローの最適化を実現。3D CAD・データ連携・AIなど最新技術を活用した業務プロセスの改善をサポートします。',
    items: [
      {
        title: '業務プロセスデジタル化',
        description: 'アナログな業務プロセスをデジタル化し、効率性と透明性を向上させます。',
      },
      {
        title: 'データ連携・自動化',
        description:
          '各種システム間のデータ連携を構築し、繰り返し作業の自動化により業務効率を大幅に向上させます。',
      },
      {
        title: 'クラウド活用支援',
        description: 'クラウド環境の導入・活用をサポートし、リモートワークやコラボレーションを実現します。',
      },
      {
        title: '3D CAD環境構築',
        description:
          '3D CADソフトウェアの選定から導入、運用まで一貫してサポートし、最適な設計環境を構築します。',
      },
    ],
  },
];

export const software = [
  { group: 'AVEVA系', items: ['AVEVA E3D', 'PDMS', 'PDS'] },
  { group: 'Autodesk系', items: ['AutoCAD Plant 3D', 'Inventor', 'Navisworks'] },
  { group: 'その他', items: ['SolidWorks', 'CATIA', 'その他各種3D CAD'] },
];

export const features = [
  { title: '豊富な実績と経験', text: 'プラント建設の現場で培った設計マネジメントの知見。' },
  { title: '専門的な技術サポート', text: '3D CADから図書レビューまで、技術に根ざした支援。' },
  { title: '柔軟な対応力', text: 'プロジェクトの規模・フェーズに合わせた最適な体制。' },
  { title: '確かな成功支援', text: '品質・安全・コスト・スケジュールの最適なバランス。' },
];

export const projects = [
  {
    title: 'xxxxx新設プロジェクト',
    year: '2025',
    category: 'New Construction',
    description:
      'xxxxxの新設プロジェクトにおいて、設計マネジメント業務を担当。複数のベンダーとの調整を行い、設計の整合性を確保し、プロジェクトを成功に導きました。',
    tags: ['設計マネジメント', 'ベンダー調整', '図書レビュー'],
  },
  {
    title: 'xxxxxxプロジェクト',
    year: '2025',
    category: 'Renovation',
    description:
      'xxxxxxの改修プロジェクトにおいて、設計コンサルティング業務を担当。設計プロセスの最適化提案を行い、コスト削減とスケジュール短縮を実現しました。',
    tags: ['設計コンサルティング', 'プロセス最適化'],
  },
  {
    title: '水処理プラント設計支援プロジェクト',
    year: '2025',
    category: 'Water Treatment',
    description:
      '水処理プラントの設計支援プロジェクトにおいて、設計マネジメントと図書レビュー業務を担当。品質確保とリスク管理に貢献しました。',
    tags: ['設計マネジメント', '図書レビュー', '品質管理'],
  },
];

export const news = [
  { date: '2025-12-15', title: '新規プロジェクト受注のお知らせ', isNew: true, category: 'Business' },
  { date: '2025-12-01', title: 'サイトを公開しました', isNew: false, category: 'Info' },
  { date: '2025-10-01', title: '設計マネジメント支援メニュー追加のお知らせ', isNew: false, category: 'Service' },
];

export const history = [
  { date: '2025年12月', text: '丸幸商会設立' },
  { date: '2026年1月', text: 'プラント設計マネジメント事業開始' },
  { date: '2026年2月', text: '設計コンサルティングサービス拡充' },
];
