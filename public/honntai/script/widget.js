// 第五録 - サイドバーウィジェット
// このファイルを編集するだけで全ページに反映されます
// 最終更新：2026-11-16（人気記事ランキングをGA4の過去28日間の数字に差し替え）

(function () {
  // ========================================
  // データ設定エリア（ここを編集してください）
  // ========================================

  const widgetData = {
    // 人気記事ランキング
    // ※ views はアナリティクス(GA4)「ページとスクリーン」の表示回数。期間は下の popularNote に書く
    popularNote: "過去28日間の表示回数（11/15時点）",
    popularArticles: [
      {
        title: "「手記の加筆」攻略ガイド",
        url: "/honntai/shukikahitsu/shukikahitsu.html",
        views: 19960,
        category: "モード攻略",
      },
      {
        title: "サバイバー・ハンター一覧",
        url: "/honntai/zyouhou/zyouhou.html",
        views: 5020,
        category: "キャラ情報",
      },
      {
        title: "ハンター内在人格解説",
        url: "/honntai/hantazinnkaku/hantazinnkaku.html",
        views: 2158,
        category: "人格",
      },
      {
        title: "サバイバー内在人格解説",
        url: "/honntai/sabazinnkaku/sabazinnkaku.html",
        views: 1754,
        category: "人格",
      },
      {
        title: "IdentityV 用語一覧",
        url: "/honntai/yougo/yougo.html",
        views: 1747,
        category: "初心者向け",
      },
    ],

    // 最近の更新（新しい順）
    recentUpdates: [
      {
        title: "最新アップデート情報（12/24）",
        url: "/honntai/saisinn/saisinn.html",
        date: "2026-12-24",
        tag: "更新情報",
      },
      {
        title: "第五カレンダー：12/24アップデート・秋季IJL決勝・COA Ⅹ祭典を追加",
        url: "/honntai/karenda/karenda.html",
        date: "2026-12-24",
        tag: "カレンダー",
      },
      {
        title: "12/18 クリスマス直前情報番組まとめを追加",
        url: "/honntai/idv-program-slider/2026christmas.html",
        date: "2026-12-21",
        tag: "番組",
      },
      {
        title: "イベント情報：クリスマスイベント2026「聖夜の魔法ツアー」を追加",
        url: "/honntai/ibento/ibento.html",
        date: "2026-12-18",
        tag: "イベント",
      },
      {
        title: "手記の加筆：燐光症の悪夢更新（無光の領域・原鉱解体・新詞章）を追加",
        url: "/honntai/shukikahitsu/shukikahitsu.html",
        date: "2026-12-24",
        tag: "モード攻略",
      },
      {
        title: "最新アップデート情報（12/17）",
        url: "/honntai/saisinn/saisinn.html",
        date: "2026-12-18",
        tag: "更新情報",
      },
      {
        title: "第五カレンダー：12/17アップデート分を追加",
        url: "/honntai/karenda/karenda.html",
        date: "2026-12-18",
        tag: "カレンダー",
      },
      {
        title: "手記の加筆：クリスマスイベント「冬夜のプレゼント探し」を追加",
        url: "/honntai/shukikahitsu/shukikahitsu.html",
        date: "2026-12-18",
        tag: "モード攻略",
      },
      {
        title: "最新アップデート情報（12/10）",
        url: "/honntai/saisinn/saisinn.html",
        date: "2026-12-11",
        tag: "更新情報",
      },
      {
        title: "「編集者」ロイ・カフィ攻略を正式スペックに更新",
        url: "/honntai/sabaiba/hennsyuusya/hennsyuusya.html",
        date: "2026-12-11",
        tag: "キャラ攻略",
      },
      {
        title: "第五カレンダー：12/10アップデート分を追加",
        url: "/honntai/karenda/karenda.html",
        date: "2026-12-11",
        tag: "カレンダー",
      },
      {
        title: "手記の加筆：12/10の調整（叙事手法・気つけの箱・倉庫拡張）を追加",
        url: "/honntai/shukikahitsu/shukikahitsu.html",
        date: "2026-12-11",
        tag: "モード攻略",
      },
      {
        title: "最新アップデート情報（12/3）",
        url: "/honntai/saisinn/saisinn.html",
        date: "2026-12-03",
        tag: "更新情報",
      },
      {
        title: "手記の加筆：新叙事手法3種・燐光症ハンターモード開放（12/3）を追加",
        url: "/honntai/shukikahitsu/shukikahitsu.html",
        date: "2026-12-03",
        tag: "モード攻略",
      },
      {
        title: "第五カレンダー：12/3アップデートとIJL最終週の対戦カードを追加",
        url: "/honntai/karenda/karenda.html",
        date: "2026-12-03",
        tag: "カレンダー",
      },
      {
        title: "2026年11月 第五人格座談会まとめを追加",
        url: "/honntai/zadankai/2026-11.html",
        date: "2026-12-02",
        tag: "座談会",
      },
      {
        title: "新サバイバー「編集者」ロイ・カフィ攻略を追加",
        url: "/honntai/sabaiba/hennsyuusya/hennsyuusya.html",
        date: "2026-11-30",
        tag: "キャラ攻略",
      },
      {
        title: "最新アップデート情報（11/26）",
        url: "/honntai/saisinn/2026-11.html",
        date: "2026-11-26",
        tag: "更新情報",
      },
      {
        title: "手記の加筆：燐光症の11/26調整・初心者向けの改善を追加",
        url: "/honntai/shukikahitsu/shukikahitsu.html",
        date: "2026-11-26",
        tag: "モード攻略",
      },
      {
        title: "第五カレンダー：11/26アップデートとIJL Week6の対戦カードを追加",
        url: "/honntai/karenda/karenda.html",
        date: "2026-11-26",
        tag: "カレンダー",
      },
      {
        title: "最新アップデート情報（11/19）",
        url: "/honntai/saisinn/2026-11.html",
        date: "2026-11-20",
        tag: "更新情報",
      },
      {
        title: "手記の加筆：燐光症の11/20調整と新詞章「予兆の箱」を追加",
        url: "/honntai/shukikahitsu/shukikahitsu.html",
        date: "2026-11-20",
        tag: "モード攻略",
      },
      {
        title: "コピーキャット：霊体状態の新機能・集計画面の改善を追加",
        url: "/honntai/kopiki/kopiki.html",
        date: "2026-11-20",
        tag: "モード攻略",
      },
      {
        title: "第五カレンダー：11/19アップデートとIJL Week5の対戦カードを追加",
        url: "/honntai/karenda/karenda.html",
        date: "2026-11-20",
        tag: "カレンダー",
      },
      {
        title: "キャラ攻略：全キャラページを最新の調整内容に更新（53キャラ）",
        url: "/honntai/zyouhou/zyouhou.html",
        date: "2026-11-16",
        tag: "キャラ情報",
      },
      {
        title: "調整まとめ：11/12のキャラ・天賦バランス調整を追加",
        url: "/honntai/tyousei/tyousei.html",
        date: "2026-11-16",
        tag: "調整",
      },
      {
        title: "最新アップデート情報（11/12）",
        url: "/honntai/saisinn/2026-11.html",
        date: "2026-11-13",
        tag: "更新情報",
      },
      {
        title: "第五カレンダー：11/12アップデートとIJL Week4の対戦カードを追加",
        url: "/honntai/karenda/karenda.html",
        date: "2026-11-12",
        tag: "カレンダー",
      },
      {
        title: "手記の加筆：燐光症のバランス調整（11/12）を追加",
        url: "/honntai/shukikahitsu/shukikahitsu.html",
        date: "2026-11-12",
        tag: "モード攻略",
      },
      {
        title: "最新アップデート情報（11/5）",
        url: "/honntai/saisinn/2026-11.html",
        date: "2026-11-09",
        tag: "更新情報",
      },
      {
        title: "手記の加筆：新シーズン『燐光症』を追加（新マップ・新職業・新異象）",
        url: "/honntai/shukikahitsu/shukikahitsu.html",
        date: "2026-11-06",
        tag: "モード攻略",
      },
      {
        title: "ペン先の空想：11月アプデ（プレイレベル・アイデアレベル等）を追加",
        url: "/honntai/pennsaki/pennsaki.html",
        date: "2026-11-05",
        tag: "モード攻略",
      },
      {
        title: "第五カレンダー：11/5アップデートとIJL Week3の対戦カードを追加",
        url: "/honntai/karenda/karenda.html",
        date: "2026-11-05",
        tag: "カレンダー",
      },
      {
        title: "サバイバーランキング：神童をSティアに追加",
        url: "/honntai/sabaran/sabaran.html",
        date: "2026-10-30",
        tag: "ランキング",
      },
      {
        title: "激アツサバイバー／ハンターを更新（脱出マスター・泣きピエロ・断罪狩人）",
        url: "/honntai/gekisaba/gekisaba.html",
        date: "2026-10-30",
        tag: "特集",
      },
      {
        title: "初心者が中級者になる5ステップを見やすくリニューアル",
        url: "/honntai/sigati/sigati.html",
        date: "2026-10-30",
        tag: "初心者向け",
      },
      {
        title: "最新アップデート情報（10/29）",
        url: "/honntai/saisinn/2026-10.html",
        date: "2026-10-29",
        tag: "更新情報",
      },
      {
        title: "手記の加筆：月宴の巡りイベントを追加",
        url: "/honntai/shukikahitsu/shukikahitsu.html",
        date: "2026-10-29",
        tag: "モード攻略",
      },
      {
        title: "ペン先の空想：ハロウィン異聞イベントを追加",
        url: "/honntai/pennsaki/pennsaki.html",
        date: "2026-10-29",
        tag: "モード攻略",
      },
      {
        title: "情報発表番組『分岐点』バージョン",
        url: "/honntai/idv-program-slider/2026bunkiten.html",
        date: "2026-10-29",
        tag: "情報番組",
      },
      {
        title: "第五カレンダーを公開",
        url: "/honntai/karenda/karenda.html",
        date: "2026-10-15",
        tag: "カレンダー",
      },
      {
        title: "荘園人格診断を公開",
        url: "/honntai/sinndann/sindan.html",
        date: "2026-10-13",
        tag: "診断",
      },
      {
        title: "第五人格クイズを公開",
        url: "/honntai/kuizu/kuizu.html",
        date: "2026-10-09",
        tag: "クイズ",
      },
    ],

    // 今日のおすすめ記事（日替わりで1つ表示）
    recommendedArticles: [
      {
        title: "荘園人格診断",
        url: "/honntai/sinndann/sindan.html",
        description:
          "16の問いに答えると、第五人格の世界であなたがなるキャラクターがわかる診断",
        category: "診断",
        image: "/honntai/images/sindan/icon.jpg",
      },
      {
        title: "「手記の加筆」完全攻略ガイド",
        url: "/honntai/shukikahitsu/shukikahitsu.html",
        description:
          "遊び方・職業・詞章システム・悪夢難易度・ハンターモードまで完全網羅！",
        category: "モード攻略",
        image: "/honntai/images/shukikahitsu/shukikahitsu.jpeg",
      },
      {
        title: "初心者が中級者になるための完全ガイド",
        url: "/honntai/sigati/sigati.html",
        description:
          "初心者から中級者になるための、確実なステップを詳しく解説！",
        category: "初心者向け",
        image: "/honntai/images/widget/suteppu.jpeg",
      },
      {
        title: "サバイバー最強ランキング2026",
        url: "/honntai/sabaran/sabaran.html",
        description: "現環境で強いサバイバーをランク形式で紹介",
        category: "ランキング",
        image: "/honntai/images/widget/sabaran.jpeg",
      },
      {
        title: "ハンター最強ランキング2026",
        url: "/honntai/hanran/hanran.html",
        description: "現環境で強いハンターをランク形式で紹介",
        category: "ランキング",
        image: "/honntai/images/widget/hanran.jpeg",
      },
      {
        title: "キャラクター別 プロが使う内在人格",
        url: "/honntai/purozinnkaku/purozinnkaku.html",
        description: "プロが実際に使っている内在人格をキャラ別に紹介します。",
        category: "内在人格",
        image: "/honntai/images/widget/purozinnkaku.jpeg",
      },
      {
        title: "第五人格 キャラクター身体能力の例外一覧",
        url: "/honntai/kyarakosei/kyarakosei.html",
        description:
          "このページでは、各能力ごとに基準値から外れているキャラクターをまとめて紹介します。",
        category: "キャラクター身体能力",
        image: "/honntai/images/widget/kosei.jpeg",
      },
      {
        title: "森のお伽話モード完全攻略",
        url: "/honntai/otogibanasi/otogibanasi.html",
        description:
          "ルール解説、動物の特殊能力、武器の効果まで完全網羅した攻略ガイド",
        category: "モード攻略",
        image: "/honntai/images/widget/otogibanasi.jpeg",
      },
      {
        title: "ペン先の空想モード 攻略ガイド",
        url: "/honntai/pennsaki/pennsaki.html",
        description: "通常マッチとは違う特殊ルールでの立ち回りを解説します。",
        category: "モード攻略",
        image: "/honntai/images/widget/pennsaki.jpeg",
      },
      {
        title: "コピーキャットモード 攻略ガイド",
        url: "/honntai/kopiki/kopiki.html",
        description:
          "特殊な能力を持つハンターにどう対応するかが攻略のカギになります。",
        category: "モード攻略",
        image: "/honntai/images/widget/kopiki.jpeg",
      },
      {
        title: "激アツ最強サバイバー",
        url: "/honntai/gekisaba/gekisaba.html",
        description: "第五人格 最強サバイバー、今激アツサバイバーを紹介！",
        category: "サバイバー",
        image: "/honntai/images/widget/gekisaba.jpeg",
      },
      {
        title: "激アツ最強ハンター",
        url: "/honntai/gekiatuhannta/gekiatuhannta.html",
        description: "第五人格 最強ハンター、今激アツハンターを紹介！",
        category: "ハンター",
        image: "/honntai/images/widget/gekihan.jpeg",
      },
      {
        title: "マップ内のロッカー活用方法",
        url: "/honntai/rokka/rokka.html",
        description: "意外と知らないロッカーの使いどころをまとめました。",
        category: "攻略",
        image: "/honntai/images/widget/rokka.jpeg",
      },
      {
        title: "第五人格 - 定型文チャット完全活用ガイド",
        url: "/honntai/chat/chat.html",
        description: "野良との連携もチャットで楽々に！！",
        category: "攻略",
        image: "/honntai/images/widget/chat.jpeg",
      },
      {
        title: "初心者おすすめキャラ",
        url: "/honntai/sigatu/sigatu.html",
        description:
          "第五人格始めて何のサバイバー、ハンター使ったら良いのか分からない。という方ランキング形式で使ってほしいキャラを3位まで発表します！！",
        category: "初心者向け",
        image: "/honntai/images/widget/syosinnsya.jpeg",
      },
      {
        title: "サバイバー内在人格完全解説",
        url: "/honntai/sabazinnkaku/sabazinnkaku.html",
        description: "第五人格のサバイバーの内在人格について紹介します。",
        category: "内在人格",
        image: "/honntai/images/widget/sabazinnkaku.jpeg",
      },
      {
        title: "ハンター内在人格完全解説",
        url: "/honntai/hantazinnkaku/hantazinnkaku.html",
        description: "第五人格のハンターの内在人格について紹介します。",
        category: "内在人格",
        image: "/honntai/images/widget/hantazinnkaku.jpeg",
      },
      {
        title: "IdentityV 用語一覧",
        url: "/honntai/yougo/yougo.html",
        description:
          "第五人格では暗黙の了解のように色々な新言語の単語が使われている。そんな用語集を作りました。",
        category: "用語集",
        image: "/honntai/images/widget/yougo.jpeg",
      },
    ],
  };

  // ========================================
  // ウィジェット生成（通常は編集不要）
  // ========================================

  const styles = `
    <style>
      .daigoroku-widget {
        background: #ffffff;
        border-radius: 12px;
        padding: 20px;
        margin-bottom: 30px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        border: 1px solid #e0e0e0;
        max-width: 800px;
        margin-left: 3cm;
        margin-right: 3cm;
      }
      .daigoroku-widget h3 {
        color: #e94560;
        font-size: 18px;
        margin: 0 0 15px 0;
        padding-bottom: 10px;
        border-bottom: 2px solid #e94560;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .daigoroku-widget h3::before {
        content: '▶';
        font-size: 14px;
      }
      .widget-item {
        background: #f8f8f8;
        margin-bottom: 10px;
        border-radius: 8px;
        transition: all 0.3s ease;
        border-left: 3px solid transparent;
        border: 1px solid #e8e8e8;
        position: relative;
      }
      .widget-item > a {
        display: block;
        padding: 12px;
        color: #333333;
        text-decoration: none;
      }
      .widget-item:hover {
        background: #fff5f7;
        border-left-color: #e94560;
        transform: translateX(5px);
        box-shadow: 0 2px 6px rgba(233, 69, 96, 0.15);
      }
      .widget-item a {
        color: #333333;
        text-decoration: none;
        font-size: 14px;
        line-height: 1.5;
      }
      .widget-item a:hover {
        color: #e94560;
      }
      .widget-item-meta {
        color: #666666;
        font-size: 12px;
        margin-top: 5px;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .widget-tag {
        background: #e94560;
        color: white;
        padding: 2px 8px;
        border-radius: 4px;
        font-size: 11px;
        font-weight: bold;
      }
      .widget-category {
        color: #4a9eff;
        font-size: 11px;
        font-weight: 500;
      }
      .widget-views {
        color: #ff8c00;
        font-size: 11px;
        font-weight: 500;
      }
      .widget-rank {
        background: linear-gradient(135deg, #e94560, #ff6b6b);
        color: white;
        width: 24px;
        height: 24px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        font-weight: bold;
        font-size: 12px;
        margin-right: 10px;
        flex-shrink: 0;
      }
      .widget-item-content {
        display: flex;
        align-items: flex-start;
        gap: 10px;
      }
      .widget-item-text {
        flex: 1;
      }
      .recommended-article {
        background: linear-gradient(135deg, #fff5f7 0%, #ffe8ec 100%);
        padding: 20px;
        border-radius: 12px;
        border: 2px solid #e94560;
        transition: all 0.3s ease;
      }
      .recommended-article:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 20px rgba(233, 69, 96, 0.2);
      }
      .recommended-header {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 12px;
      }
      .recommended-icon {
        width: 60px;
        height: 60px;
        border-radius: 8px;
        object-fit: cover;
        border: 2px solid #e94560;
        flex-shrink: 0;
      }
      .recommended-title {
        color: #333;
        font-size: 16px;
        font-weight: bold;
        margin: 0;
        line-height: 1.4;
      }
      .recommended-description {
        color: #666;
        font-size: 13px;
        line-height: 1.6;
        margin: 10px 0;
      }
      .recommended-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 12px;
        padding-top: 12px;
        border-top: 1px solid rgba(233, 69, 96, 0.2);
      }
      .recommended-category {
        background: #e94560;
        color: white;
        padding: 4px 10px;
        border-radius: 12px;
        font-size: 11px;
        font-weight: bold;
      }
      .recommended-date {
        color: #999;
        font-size: 11px;
      }
      @media (max-width: 768px) {
        .daigoroku-widget {
          padding: 15px;
          margin-left: 10px;
          margin-right: 10px;
        }
      }
    </style>
  `;

  function formatDate(dateStr) {
    // Safari は "2026-7-30" 形式を解釈できないため "/" 区切りに変換
    const date = new Date(String(dateStr).replace(/-/g, "/"));
    if (isNaN(date.getTime())) return dateStr;
    const now = new Date();
    const diffDays = Math.floor(Math.abs(now - date) / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return "今日";
    if (diffDays === 1) return "昨日";
    if (diffDays < 7) return `${diffDays}日前`;
    return `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}`;
  }

  function formatViews(views) {
    if (views >= 10000) return `${(views / 10000).toFixed(1)}万`;
    return views.toLocaleString();
  }

  function generatePopularSection() {
    const items = widgetData.popularArticles
      .map(
        (article, index) => `
      <div class="widget-item">
        <a href="${article.url}">
          <div class="widget-item-content">
            <span class="widget-rank">${index + 1}</span>
            <div class="widget-item-text">
              <div>${article.title}</div>
              <div class="widget-item-meta">
                <span class="widget-category">${article.category}</span>
                <span class="widget-views">👁 ${formatViews(
                  article.views,
                )}</span>
              </div>
            </div>
          </div>
        </a>
      </div>
    `,
      )
      .join("");

    return `
      <div class="daigoroku-widget">
        <h3>人気記事ランキング</h3>
        ${widgetData.popularNote ? `<p style="margin: -4px 0 8px; font-size: 12px; color: #888">${widgetData.popularNote}</p>` : ""}
        ${items}
      </div>
    `;
  }

  function generateRecentSection() {
    const items = widgetData.recentUpdates
      .map(
        (article) => `
      <div class="widget-item">
        <a href="${article.url}">
          <div>${article.title}</div>
          <div class="widget-item-meta">
            <span class="widget-tag">${article.tag}</span>
            <span>${formatDate(article.date)}</span>
          </div>
        </a>
      </div>
    `,
      )
      .join("");

    return `
      <div class="daigoroku-widget">
        <h3>最近の更新</h3>
        ${items}
      </div>
    `;
  }

  function generateRecommendedSection() {
    const today = new Date();
    const dayOfYear = Math.floor(
      (today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24,
    );
    const index = dayOfYear % widgetData.recommendedArticles.length;
    const article = widgetData.recommendedArticles[index];

    return `
      <div class="daigoroku-widget">
        <h3>今日のおすすめ記事</h3>
        <a href="${article.url}" style="text-decoration: none; display: block;">
          <div class="recommended-article">
            <div class="recommended-header">
              <img src="${article.image}" alt="${
                article.title
              }" class="recommended-icon" loading="lazy" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2260%22 height=%2260%22%3E%3Crect fill=%22%23e94560%22 width=%2260%22 height=%2260%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 fill=%22white%22 font-size=%2230%22%3E?%3C/text%3E%3C/svg%3E'">
              <h4 class="recommended-title">${article.title}</h4>
            </div>
            <p class="recommended-description">${article.description}</p>
            <div class="recommended-footer">
              <span class="recommended-category">${article.category}</span>
              <span class="recommended-date">${
                today.getMonth() + 1
              }/${today.getDate()} おすすめ</span>
            </div>
          </div>
        </a>
      </div>
    `;
  }

  function insertWidget() {
    const container = document.getElementById("sidebar-widget");
    if (!container) return;

    const widgetHTML = `
      ${styles}
      ${generatePopularSection()}
      ${generateRecentSection()}
      ${generateRecommendedSection()}
    `;

    container.innerHTML = widgetHTML;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", insertWidget);
  } else {
    insertWidget();
  }
})();
