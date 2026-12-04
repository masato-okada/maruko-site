export const company = {
  name: '丸幸商会',
  nameEn: 'Maruko Shokai',
  tagline: 'プラント設計マネジメント・設計コンサルティング',
  address: '東京都文京区本郷',
  mail: 'info@example.co.jp',
  hours: '平日 9:00〜18:00',
  founded: '2025年12月',
  business: 'プラント設計マネジメント、設計コンサルティング、DX・AI活用支援',
  representative: '代表取締役 丸田 秀幸',
};

export const nav = [
  { to: '/', label: 'トップ' },
  { to: '/company', label: '会社案内' },
  { to: '/services', label: 'サービス' },
  { to: '/projects', label: '実績' },
  { to: '/news', label: 'お知らせ' },
  { to: '/contact', label: 'お問い合わせ' },
];

/* Photographs: licensed stand-ins from Wikimedia Commons until the client's own are shot. */
export type Photo = {
  id: string;
  alt: string;
  w: number;
  h: number;
  by: string;
  licence: string;
  page: string;
  sizes: number[];
};

export const photos: Record<string, Photo> = {
  heroNight: {
    id: 'f128138756',
    alt: '夜の石油化学プラント。照明に照らされた塔と配管が青い空を背に立つ',
    w: 1280,
    h: 853,
    by: 'MaedaAkihiko',
    licence: 'CC BY-SA 4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Kashima-Oil_East-gate_Night.jpg',
    sizes: [500, 960, 1280],
  },
  aerialNight: {
    id: 'f175481624',
    alt: '臨海工業地帯の夜景を高所から見下ろす',
    w: 960,
    h: 640,
    by: 'Yudai_photography',
    licence: 'CC BY 4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Okayama-Night_view_of_the_industrial_plant_in_Mizushima-xl.jpg',
    sizes: [500, 960],
  },
  column: {
    id: 'f147389820',
    alt: '鉄骨の架構に組み込まれた蒸留塔と配管を見上げる',
    w: 1280,
    h: 859,
    by: 'anaxmedia',
    licence: 'CC BY-SA 2.0',
    page: 'https://commons.wikimedia.org/wiki/File:Multi-Column_Distillation_Column_at_Angostura.jpg',
    sizes: [500, 960, 1280],
  },
  towers: {
    id: 'f42830235',
    alt: '曇り空の下に並ぶ化学プラントの塔槽と配管',
    w: 1280,
    h: 992,
    by: 'CEphoto, Uwe Aranas',
    licence: 'CC BY-SA 3.0',
    page: 'https://commons.wikimedia.org/wiki/File:Cologne_Germany_Windsock-in-a-petrochemical-plant-01.jpg',
    sizes: [500, 960, 1280],
  },
  maintenance: {
    id: 'f44574102',
    alt: 'クレーンが入った保全工事中のプラント構造物',
    w: 960,
    h: 1433,
    by: 'CEphoto, Uwe Aranas',
    licence: 'CC BY-SA 3.0',
    page: 'https://commons.wikimedia.org/wiki/File:Cologne_Germany_Maintenance-work-in-petrochemical-plant-01.jpg',
    sizes: [500, 960],
  },
  valve: {
    id: 'f195963587',
    alt: '金属配管に取り付けられた赤いハンドルのバルブと圧力計',
    w: 1280,
    h: 853,
    by: 'Shixart1985',
    licence: 'CC BY 2.0',
    page: 'https://commons.wikimedia.org/wiki/File:Close-up_view_of_a_red_valve_on_a_metallic_pipe_system_with_a_pressure_gauge_in_an_industrial_setting.jpg',
    sizes: [500, 960, 1280],
  },
  piping: {
    id: 'f38012252',
    alt: '保温材を巻いた配管が何本も交差するプラント内部',
    w: 960,
    h: 720,
    by: 'Alf van Beem',
    licence: 'CC0',
    page: 'https://commons.wikimedia.org/wiki/File:Piping_pic1.JPG',
    sizes: [500, 960],
  },
};

export type Service = {
  id: string;
  title: string;
  summary: string;
  photo: keyof typeof photos;
  items: { title: string; text: string }[];
};

export const services: Service[] = [
  {
    id: 'design-management',
    title: '設計マネジメント',
    summary: 'プラント設計プロジェクト全体の進捗、品質、リスクを管理し、設計チームと関係者の調整を担います。',
    photo: 'column',
    items: [
      {
        title: '進捗・品質・リスクの管理',
        text: '設計全体の進捗を把握し、品質基準を保ちながら、リスクを早い段階で見つけて手を打ちます。',
      },
      {
        title: 'ベンダー調整',
        text: '複数のベンダーとの調整を代行し、設計の整合を確かめます。技術課題の解決や工程の調整も担います。',
      },
      {
        title: '図書レビュー',
        text: '設計図書を技術の観点から確認し、品質の確保とリスクの早期発見につなげます。',
      },
      {
        title: '設計チームの調整',
        text: '設計チーム内の情報共有と意思決定を整え、関係者との調整を支えます。',
      },
    ],
  },
  {
    id: 'design-consulting',
    title: '設計コンサルティング',
    summary: '設計プロセスの見直し、設計品質の向上、コスト削減の提案で、設計上の課題を解きます。',
    photo: 'valve',
    items: [
      {
        title: '設計プロセスの最適化',
        text: '今の設計プロセスを分析し、効率と品質を上げる進め方を提案し、定着まで伴走します。',
      },
      {
        title: '設計品質の向上',
        text: '品質の評価基準づくり、管理体制の構築、継続的な改善を支援します。',
      },
      {
        title: 'コスト削減の提案',
        text: '設計段階で材料選定や設計手法を見直し、プロジェクト全体のコストを下げます。',
      },
      {
        title: '技術コンサルティング',
        text: '技術上の課題に専門の立場から助言し、解決の選択肢を示します。',
      },
    ],
  },
  {
    id: 'dx-ai',
    title: 'DX・AI活用支援',
    summary: '設計業務のデジタル化と3D CAD環境の整備を進め、データ連携やAIで繰り返し作業を減らします。',
    photo: 'piping',
    items: [
      {
        title: '業務プロセスのデジタル化',
        text: '紙と手作業に頼る工程をデジタルに置き換え、進捗と判断の経緯を追えるようにします。',
      },
      {
        title: 'データ連携と自動化',
        text: 'システム間のデータ連携を組み、繰り返しの作業を自動化します。',
      },
      {
        title: 'AIによる図書確認の支援',
        text: '設計図書の照合や不整合の抽出にAIを使い、人は判断に集中できるようにします。',
      },
      {
        title: '3D CAD環境の構築',
        text: 'ソフトの選定から導入、運用まで支援し、プロジェクトに合う設計環境を整えます。',
      },
    ],
  },
];

export const steps = [
  { title: '現状を読む', text: '設計の体制、図書の状態、工程と課題を確認し、要所を特定します。' },
  { title: '計画を組む', text: 'レビューの時期、ベンダー調整の順序、品質の基準を決めて共有します。' },
  { title: '設計を進める', text: '進捗と品質を見ながら調整を重ね、問題は早い段階で解きます。' },
  { title: '引き渡す', text: '図書と経緯を整理して引き渡し、次のフェーズに備えます。' },
];

export const software = [
  { group: 'AVEVA', items: ['AVEVA E3D', 'PDMS', 'PDS'] },
  { group: 'Autodesk', items: ['AutoCAD Plant 3D', 'Inventor', 'Navisworks'] },
  { group: 'その他', items: ['SolidWorks', 'CATIA', '各種3D CAD'] },
];

export const projects = [
  {
    title: '新設プラントの設計マネジメント',
    year: '2025',
    text: '新設プロジェクトで設計マネジメントを担当。複数のベンダーとの調整を行い、設計の整合を確保しました。',
    tags: ['設計マネジメント', 'ベンダー調整', '図書レビュー'],
    photo: 'towers' as const,
  },
  {
    title: '改修プロジェクトの設計コンサルティング',
    year: '2025',
    text: '改修プロジェクトで設計プロセスの見直しを提案し、コストと工期の削減につなげました。',
    tags: ['設計コンサルティング', 'プロセス最適化'],
    photo: 'piping' as const,
  },
  {
    title: '水処理プラントの設計支援',
    year: '2025',
    text: '水処理プラントで設計マネジメントと図書レビューを担当。品質の確保とリスク管理に貢献しました。',
    tags: ['設計マネジメント', '図書レビュー', '品質管理'],
    photo: 'valve' as const,
  },
];

export const news = [
  { date: '2025-12-15', title: '新規プロジェクト受注のお知らせ' },
  { date: '2025-12-01', title: 'ウェブサイトを公開しました' },
  { date: '2025-10-01', title: '設計マネジメント支援のメニューを追加しました' },
];

export const history = [
  { date: '2025年12月', text: '丸幸商会を設立' },
  { date: '2026年1月', text: 'プラント設計マネジメント事業を開始' },
  { date: '2026年2月', text: '設計コンサルティングのサービスを拡充' },
];
