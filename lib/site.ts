export const site = {
  name: "SERILUD TOKYO Founder Program",
  reading: "セリルード・トーキョー ファウンダー・プログラム",
  loungeName: "SERILUD TOKYO",
  companyName: "株式会社NOVILIEU",
  description:
    "空気を整え、AIで作り、仲間と磨き、港区から発信する。事業が動き出す実験型ワークラウンジを、立ち上げ期から一緒につくるFounderを募集します。",
};

export const STRIPE_LINKS = {
  founderPass: process.env.NEXT_PUBLIC_STRIPE_FOUNDER_PASS_URL || "#",
  founderPlus: process.env.NEXT_PUBLIC_STRIPE_FOUNDER_PLUS_URL || "#",
  corporateFounderTrial:
    process.env.NEXT_PUBLIC_STRIPE_CORPORATE_FOUNDER_URL || "#",
};

export type PlanId = keyof typeof STRIPE_LINKS;

export type FounderPlan = {
  id: PlanId;
  name: string;
  price: string;
  priceValue: string;
  limited: string;
  audience: string;
  description: string;
  ctaLabel: string;
  stripeLink: string;
  tone: "standard" | "plus" | "corporate";
  features: string[];
  modalHighlights: string[];
  consultationHref?: string;
};

export type TextSection = {
  title: string;
  body?: string;
  items?: string[];
};

export const isStripeReady = (url: string) => url.startsWith("https://");

export const plans: FounderPlan[] = [
  {
    id: "founderPass",
    name: "Founder Pass",
    price: "55,000円（税込）",
    priceValue: "55,000円",
    limited: "初回30名限定",
    audience: "個人向け",
    description:
      "SERILUD TOKYOの立ち上げを応援し、正式オープン前からβプログラム・内覧・プレオープン体験に参加できる個人向けFounderプランです。",
    ctaLabel: "Founder Passに申し込む",
    stripeLink: STRIPE_LINKS.founderPass,
    tone: "standard",
    features: [
      "Founder向けβプログラム参加",
      "Founder限定内覧",
      "プレオープン体験利用 3回",
      "イベント優先申込",
      "正式会員優先申込",
      "Founder List掲載（希望者のみ）",
      "Founder Letter（月1回以上）",
    ],
    modalHighlights: [
      "Founder向けβプログラムに参加できます。",
      "物件契約後、Founder限定の内覧・構想説明に参加できます。",
      "プレオープン期間中、予約制で最大3回まで体験利用できます。",
      "正式会員募集時に、一般募集より先に案内・申込できます。",
    ],
  },
  {
    id: "founderPlus",
    name: "Founder Plus",
    price: "110,000円（税込）",
    priceValue: "110,000円",
    limited: "初回20名限定",
    audience: "個人向け・深く参加",
    description:
      "SERILUD TOKYOの立ち上げを、より深く応援・参加したい方向けのFounderプランです。",
    ctaLabel: "Founder Plusに申し込む",
    stripeLink: STRIPE_LINKS.founderPlus,
    tone: "plus",
    features: [
      "Founder Passの内容すべて",
      "プレオープン体験利用 最大8回",
      "Founder限定内覧に同伴ゲスト1名まで参加可能",
      "Founder Profile掲載（希望者のみ）",
      "正式会員募集時の最優先案内",
    ],
    modalHighlights: [
      "Founder Passの内容すべてが含まれます。",
      "プレオープン体験利用はFounder Pass分を含めて合計最大8回です。",
      "Founder限定内覧に限り、同伴ゲスト1名まで参加できます。",
      "正式会員募集時にFounder Passよりも先に案内します。",
    ],
  },
  {
    id: "corporateFounderTrial",
    name: "Corporate Founder Trial",
    price: "330,000円（税込）",
    priceValue: "330,000円",
    limited: "初回3社限定",
    audience: "法人・チーム向け",
    description:
      "正式法人プランを検討する前に、SERILUD TOKYOの構想、βプログラム、内覧、プレオープン体験、立ち上げ状況を確認できる法人向けFounder Trialです。",
    ctaLabel: "Corporate Founder Trialに申し込む",
    stripeLink: STRIPE_LINKS.corporateFounderTrial,
    consultationHref: "#legal-contact",
    tone: "corporate",
    features: [
      "登録メンバー3名まで",
      "Founder向けβプログラム参加",
      "法人向けSERILUD構想説明 60分",
      "Founder限定内覧に最大3名まで参加可能",
      "プレオープン体験利用 10枠",
      "Corporate Founder List掲載（希望法人のみ）",
      "正式法人プラン募集時の優先商談権",
      "Founder Letter（月1回以上）",
    ],
    modalHighlights: [
      "登録メンバー3名まで参加できます。",
      "法人チームでの利用イメージや正式法人プランについて60分説明します。",
      "Founder限定内覧に最大3名まで参加できます。",
      "登録メンバー3名の範囲内で、法人全体で最大10枠まで体験利用できます。",
    ],
  },
];

export const programPillars = [
  {
    label: "空気を整える",
    text: "集中、会話、制作が切り替わる空気環境を、立ち上げ期から検証します。",
  },
  {
    label: "AIで作る",
    text: "企画、文章、画像、資料、発信をAIで加速する実験を重ねます。",
  },
  {
    label: "仲間と磨く",
    text: "経営者、士業、クリエイター、AI活用者、法人チームが交差する場をつくります。",
  },
  {
    label: "港区から発信する",
    text: "メンバーの挑戦を外へ届く形に編集し、発信していきます。",
  },
];

export const comparisonRows = [
  {
    label: "対象",
    founderPass: "個人",
    founderPlus: "個人・より深く参加したい方",
    corporateFounderTrial: "法人・チーム",
  },
  {
    label: "募集枠",
    founderPass: "初回30名",
    founderPlus: "初回20名",
    corporateFounderTrial: "初回3社",
  },
  {
    label: "登録人数",
    founderPass: "本人のみ",
    founderPlus: "本人のみ",
    corporateFounderTrial: "3名まで",
  },
  {
    label: "プレオープン体験",
    founderPass: "最大3回",
    founderPlus: "合計最大8回",
    corporateFounderTrial: "法人全体で10枠",
  },
  {
    label: "内覧参加",
    founderPass: "本人",
    founderPlus: "同伴ゲスト1名まで",
    corporateFounderTrial: "最大3名まで",
  },
  {
    label: "優先案内",
    founderPass: "正式会員優先申込",
    founderPlus: "正式会員募集時の最優先案内",
    corporateFounderTrial: "正式法人プラン募集時の優先商談権",
  },
];

export const commonConditions: TextSection[] = [
  {
    title: "Founder向けβプログラムについて",
    body:
      "Founder向けβプログラムは、SERILUD TOKYOの正式オープン前に実施する、立ち上げ期の実験プログラムです。内容は、SERILUD TOKYOの構想説明、プロジェクト共有、制作・発信・交流に関するプログラム等を予定しています。実施内容・日程・会場は、準備状況に応じてSERILUDが指定します。一部プログラムは、オンライン、既存会場、提携スペース等で実施する場合があります。",
  },
  {
    title: "プレオープン体験利用について",
    items: [
      "事前予約制です。",
      "1回または1枠あたりの利用時間は最大4時間を目安とします。",
      "利用可能日時は、SERILUDが指定するプレオープン期間・営業時間内とします。",
      "満席時は別日程をご案内する場合があります。",
      "Founder Pass、Founder Plusの体験利用は本人のみです。",
      "Founder Plusの同伴ゲストは、Founder限定内覧のみ対象です。プレオープン体験利用には含まれません。",
      "Founder Plusのプレオープン体験利用は、Founder Pass分を含めて合計最大8回です。",
      "Corporate Founder Trialは、登録メンバー3名の範囲内で利用できます。",
      "Corporate Founder Trialのプレオープン体験利用は、法人全体で合計10枠です。",
      "Corporate Founder Trialの同時利用は原則2名までです。",
      "固定席、専用区画、登記利用、会議室占有、第三者への再貸与は含まれません。",
    ],
  },
  {
    title: "イベント優先申込について",
    body:
      "イベント優先申込は、SERILUD主催イベントについて、一般募集より先に案内・申込できる権利です。イベントの内容により、別途参加料が発生する場合があります。すべてのイベントへの無料参加を保証するものではありません。",
  },
  {
    title: "Founder List・Founder Profile掲載について",
    body:
      "Founder List、Founder Profile、Corporate Founder Listへの掲載は希望者・希望法人のみです。掲載内容は、名前、会社名、団体名、屋号、SNS、Webサイト等を想定しています。掲載内容については、SERILUD側で確認のうえ掲載します。",
  },
  {
    title: "Founder Letterについて",
    body:
      "Founder Letterでは、SERILUD TOKYOの立ち上げ状況、物件・空間設計・βプログラム・プレオープン準備・正式会員募集の進捗などを、月1回以上、公開できる範囲で共有します。物件交渉、契約条件、個人名、法人名、資金調達、その他守秘性のある情報については、共有できない場合があります。",
  },
];

export const refundPolicy: TextSection[] = [
  {
    title: "返金条件",
    body:
      "Founder Programは、正式オープン前の立ち上げ期に参加するためのプログラムです。お申し込み前に、内容・共通条件・注意事項をご確認ください。",
    items: [
      "決済後7日以内、かつβプログラム・内覧・プレオープン体験利用等に未参加の場合は返金可能です。",
      "1回でも対象プログラムに参加した場合、原則として返金対象外となります。",
      "主催者都合により主要プログラムが実施できない場合は、代替日程、代替プログラム、一部返金のいずれかで対応します。",
      "お客様都合による無断欠席、予約日時の失念、参加機会の未利用については、原則として返金対象外となります。",
      "返金が発生する場合、決済手数料等の扱いについては個別にご案内します。",
    ],
  },
];

export const cautions: TextSection[] = [
  {
    title: "正式オープン前のプロジェクトです",
    body:
      "SERILUD TOKYOは、正式オープンに向けて準備中のプロジェクトです。物件契約、内装、設備、プレオープン、正式オープンの時期は、準備状況・契約状況・行政手続・施工状況等により変更となる可能性があります。Founder向けβプログラム、Founder Letter、構想説明等は、物件契約前でも、既存会場、オンライン、提携スペース等を活用して実施する場合があります。",
  },
  {
    title: "出資・投資商品ではありません",
    body:
      "Founder Programは、出資、寄付、株式、社債、利益分配、投資商品ではありません。金銭的リターン、配当、利益分配、株式取得を目的とするものではありません。",
  },
  {
    title: "金券・プリペイド残高ではありません",
    body:
      "Founder Programは、SERILUD TOKYOの立ち上げ期に参加するためのプログラムです。各プランに含まれる内容は、βプログラム参加、内覧、プレオープン体験利用、優先案内、Founder List掲載、Founder Letter等です。本プログラムは、「55,000円分の利用券」「110,000円分のクレジット」「330,000円分の残高」等の金券・プリペイド残高ではありません。",
  },
  {
    title: "保証・利用ルールについて",
    body:
      "空気環境、設備、内装、利用ルール、イベント内容、正式会員プランは、準備状況により変更となる場合があります。医療的効果、健康改善、認知機能向上、売上向上、商談成立、投資成果等を保証するものではありません。Founder Programの権利は、原則として本人または登録法人・登録メンバーに限り利用できます。第三者への譲渡、転売、貸与はできません。迷惑行為、営業目的の過度な勧誘、他のFounder・会員・運営に対する不適切な言動があった場合、参加をお断りする場合があります。",
  },
];

export const faqItems = [
  {
    question: "Founder Programは前売り券ですか？",
    answer:
      "単なる前売り券ではありません。正式オープン前のβプログラム、内覧、プレオープン体験、Founder Letterを通じて、SERILUD TOKYOができていく過程に参加するためのプログラムです。",
  },
  {
    question: "正式オープン前でも参加できますか？",
    answer:
      "はい。準備状況に応じて、オンライン、既存会場、提携スペース等を活用したβプログラムや構想説明を実施する場合があります。",
  },
  {
    question: "Stripeリンクはどこで差し替えますか？",
    answer:
      "NEXT_PUBLIC_STRIPE_FOUNDER_PASS_URL、NEXT_PUBLIC_STRIPE_FOUNDER_PLUS_URL、NEXT_PUBLIC_STRIPE_CORPORATE_FOUNDER_URL の環境変数で差し替えます。未設定の場合、申込ボタンは準備中になります。",
  },
  {
    question: "Corporate Founder Trialは相談してから申し込めますか？",
    answer:
      "はい。法人プランはStripe決済への導線に加えて、相談導線も用意しています。正式な問い合わせ先が決まり次第、メールアドレスまたはフォームURLへ差し替えてください。",
  },
  {
    question: "イベントはすべて無料ですか？",
    answer:
      "すべてのイベントへの無料参加を保証するものではありません。SERILUD主催イベントについて一般募集より先に案内・申込できますが、一部イベントは別途参加料が発生する場合があります。",
  },
];

export const legalRows = [
  ["販売業者", "株式会社NOVILIEU"],
  ["運営責任者", "床次 佳浩"],
  ["所在地", "TODO 会社の登記住所または事業所住所"],
  ["電話番号", "TODO 電話番号"],
  ["メールアドレス", "TODO 問い合わせ用メールアドレス"],
  ["販売URL", "TODO Founder募集ページURL"],
  [
    "販売価格",
    "Founder Pass：55,000円（税込）\nFounder Plus：110,000円（税込）\nCorporate Founder Trial：330,000円（税込）",
  ],
  [
    "商品代金以外の必要料金",
    "インターネット接続料金、通信料金等はお客様のご負担となります。\n現地参加に伴う交通費、宿泊費、飲食費等はお客様のご負担となります。\n一部イベントは別途参加料が発生する場合があります。",
  ],
  ["支払方法", "クレジットカード決済。決済処理にはStripeを利用します。"],
  ["支払時期", "お申し込み時に決済が行われます。"],
  [
    "提供時期",
    "Founder Letterは、決済完了後、準備が整い次第開始します。\nFounder向けβプログラムは、正式オープン前の準備期間中に順次実施します。\nFounder限定内覧は、物件契約後に実施予定です。\nプレオープン体験利用は、正式オープン前のプレオープン期間中に実施予定です。\n物件契約、内装、プレオープン、正式オープンの時期は、準備状況により変更となる可能性があります。",
  ],
  [
    "申込期間",
    "各プランの募集枠が満了した時点で受付を終了します。\n募集期間を設定する場合は、募集ページに記載します。",
  ],
  [
    "キャンセル・返金について",
    "決済後7日以内、かつβプログラム・内覧・プレオープン体験利用等に未参加の場合は返金可能です。\n1回でも対象プログラムに参加した場合、原則として返金対象外となります。\n主催者都合により主要プログラムが実施できない場合は、代替日程、代替プログラム、一部返金のいずれかで対応します。",
  ],
  [
    "役務の提供条件",
    "各プランの内容、共通条件、注意事項に記載しています。\nプレオープン体験利用は事前予約制です。\n固定席、専用区画、登記利用、会議室占有、第三者への再貸与は含まれません。",
  ],
  [
    "表現および商品に関する注意書き",
    "本プログラムは、SERILUD TOKYOの立ち上げ期に参加するためのFounder Programです。\n出資、寄付、株式、社債、利益分配、投資商品ではありません。\n医療的効果、健康改善、認知機能向上、売上向上、商談成立、投資成果等を保証するものではありません。",
  ],
  ["問い合わせ先", "TODO 問い合わせ用メールアドレス\nTODO 問い合わせフォームURL"],
];

export const privacySections: TextSection[] = [
  {
    title: "取得する情報",
    body:
      "お問い合わせ、申込、相談等の際に、氏名、会社名、メールアドレス、電話番号、問い合わせ内容等を取得する場合があります。",
  },
  {
    title: "利用目的",
    body:
      "取得した情報は、Founder Programの案内、問い合わせ対応、本人確認、サービス提供、重要なお知らせの送付、運営改善のために利用します。",
  },
  {
    title: "第三者提供",
    body:
      "法令に基づく場合を除き、本人の同意なく個人情報を第三者に提供しません。決済処理にはStripeを利用し、決済情報はStripeの規約およびプライバシーポリシーに従って取り扱われます。",
  },
  {
    title: "開示・訂正・削除",
    body:
      "個人情報の開示、訂正、利用停止、削除を希望される場合は、問い合わせ先までご連絡ください。本人確認のうえ、法令に従って対応します。",
  },
];

export const termsSections: TextSection[] = [
  {
    title: "本規約の適用",
    body:
      "本規約は、SERILUD TOKYO Founder Programへの申込および参加に適用されます。申込者は、本規約、共通条件、返金条件、注意事項を確認し、同意したうえで申し込むものとします。",
  },
  {
    title: "プログラム内容",
    body:
      "本プログラムは、SERILUD TOKYOの立ち上げ期に参加するためのプログラムです。内容、日程、会場、提供方法は、準備状況により変更となる場合があります。",
  },
  {
    title: "禁止事項",
    items: [
      "第三者への権利の譲渡、転売、貸与",
      "他の参加者、会員、運営に対する迷惑行為や不適切な言動",
      "営業目的の過度な勧誘",
      "法令または公序良俗に反する行為",
    ],
  },
  {
    title: "免責",
    body:
      "本プログラムは、医療的効果、健康改善、認知機能向上、売上向上、商談成立、投資成果等を保証するものではありません。正式オープン時期や提供内容は、準備状況により変更となる場合があります。",
  },
];
