/**
 * 前期日程・入学難易度 比較アプリ（React + Tailwind CSS / 1ファイル完結）
 *
 * ▼ データを直すときは、このファイル冒頭の UNIVERSITY_DATA を編集してください。
 *   画面内の「データ編集」パネルからも編集できます（ブラウザに保存）。
 *
 * flags（データ種別フラグ）の意味
 *   official   : 公式確定値（大学の募集要項・入試結果で確認）
 *   yobiko     : 予備校公表目安（河合塾Kei-Net等で確認したボーダー・偏差値）
 *   secondary  : 情報サイト掲載値（パスナビ等に掲載された大学公表データ）
 *   unverified : 参考値（要項・最新年度データで要確認）
 *   none       : データなし（非公表など）
 */
import React, { useEffect, useMemo, useRef, useState } from "react";
import html2canvas from "html2canvas";

/* ========================================================================== */
/*  型                                                                         */
/* ========================================================================== */

export type Flag = "official" | "yobiko" | "secondary" | "unverified" | "none";

export interface ExamResult {
  year: number; // 入試実施年度（例: 2026 = 2026年度入試）
  min: number | null; // 合格最低点（総合点・totalMax と同じ満点基準）
  avg: number | null; // 合格者平均点
}

export interface Entry {
  id: string;
  univ: string; // 大学名（例: 京都大学）
  univShort: string; // 略称（例: 京大）
  faculty: string; // 学部・学科名（例: 薬学部 / 工学部 情報学科）
  category: string; // 文系 / 理系 / 医 / 歯 / 薬 / 情報 / 工 など
  isMedical: boolean; // 医学部医学科なら true（必要割合のプリセットが 90/85/80 に）
  quotaLabel: string; // 募集区分（例: 一括募集）
  quota: number | null; // 前期定員
  quotaNote?: string; // 募集区分の補足
  hensachi: number | null; // 河合塾ボーダー偏差値（目安）
  kyoteRate: number | null; // 共通テストボーダー得点率（%）
  bairitsu: number | null; // 志願倍率（目安）
  bairitsuYear?: number | null;
  totalMax: number; // 総合満点
  kyoteMax: number; // 共通テスト満点（2段階選抜のみで配点なしなら 0）
  nijiMax: number; // 2次試験満点
  kyoteBreakdown: string; // 共通テスト科目・配点内訳
  kyoteNote?: string;
  nijiBreakdown: string; // 2次試験科目・配点
  nijiNote?: string; // 特記事項（国語記述あり、面接あり等）
  results: ExamResult[]; // 合格最低点・平均点（新しい年度から）
  suitedFor: string[]; // こんな人に向いている（3点。**太字** 可）
  footnotes: string[]; // 脚注・注意点
  flags: { difficulty: Flag; allocation: Flag; results: Flag };
  sources: string[]; // 出典URL
}

/* ========================================================================== */
/*  ▼▼▼ 編集用データ（ここを書き換えればOK） ▼▼▼                                */
/* ========================================================================== */

export const BASE_YEAR_LABEL = "2026年度入試結果・2027年度ボーダー基準";

// <<<DATA-START>>>
export const UNIVERSITY_DATA: Entry[] = [
  {
    "id": "tokyo-bun1",
    "univ": "東京大学",
    "univShort": "東大",
    "faculty": "文科一類",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "科類別募集（前期）",
    "quota": 387,
    "quotaNote": "入学後2年間は教養学部、3年次から進学選択で学部へ",
    "hensachi": 67.5,
    "kyoteRate": 86,
    "bairitsu": 3.1,
    "bairitsuYear": 2026,
    "totalMax": 550,
    "kyoteMax": 110,
    "nijiMax": 440,
    "kyoteBreakdown": "国200 地歴公民200(2科目) 数200 理100 外200 情報100（計1000→110換算）",
    "kyoteNote": "1000点満点を110点に圧縮",
    "nijiBreakdown": "国120・数80・地歴120(2科目)・外120",
    "nijiNote": "小論文・面接なし。国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 325.01,
        "avg": 352.7684
      },
      {
        "year": 2025,
        "min": 336.29,
        "avg": 359.7405
      }
    ],
    "suitedFor": [
      "2次の記述（国・地歴・英）で勝負したい人",
      "地歴2科目を深く論述できる人",
      "共テの比重が小さい方が良い人"
    ],
    "footnotes": [
      "第1段階選抜: 志願者が募集人員の約2.5倍に達した場合、共通テストの成績で実施（大学公表の予定倍率）",
      "共通テスト1000点満点を110点に換算（圧縮配点）し、2次440点と合算して550点満点で判定",
      "合格最低点・平均点は大学公表（令和9年度募集要項 別紙）の550点満点ベース",
      "2027年度は募集人員が387人（2026年度は401人）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://www.u-tokyo.ac.jp/content/400303085.pdf",
      "https://www.u-tokyo.ac.jp/ja/admissions/undergraduate/e01_02_01.html",
      "https://search.keinet.ne.jp/1120/general/border_rate",
      "https://search.keinet.ne.jp/1120/general/exam_subject",
      "https://search.keinet.ne.jp/1120/general/exam_result"
    ]
  },
  {
    "id": "tokyo-bun2",
    "univ": "東京大学",
    "univShort": "東大",
    "faculty": "文科二類",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "科類別募集（前期）",
    "quota": 341,
    "quotaNote": "入学後2年間は教養学部、3年次から進学選択で学部へ",
    "hensachi": 67.5,
    "kyoteRate": 85,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 550,
    "kyoteMax": 110,
    "nijiMax": 440,
    "kyoteBreakdown": "国200 地歴公民200(2科目) 数200 理100 外200 情報100（計1000→110換算）",
    "kyoteNote": "1000点満点を110点に圧縮",
    "nijiBreakdown": "国120・数80・地歴120(2科目)・外120",
    "nijiNote": "小論文・面接なし。国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 330.47,
        "avg": 353.9396
      },
      {
        "year": 2025,
        "min": 332.24,
        "avg": 355.8092
      }
    ],
    "suitedFor": [
      "2次の記述（国・地歴・英）で勝負したい人",
      "地歴2科目を深く論述できる人",
      "共テの比重が小さい方が良い人"
    ],
    "footnotes": [
      "第1段階選抜: 志願者が募集人員の約2.5倍に達した場合、共通テストの成績で実施（大学公表の予定倍率）",
      "共通テスト1000点満点を110点に換算（圧縮配点）し、2次440点と合算して550点満点で判定",
      "合格最低点・平均点は大学公表（令和9年度募集要項 別紙）の550点満点ベース",
      "2027年度は募集人員が341人（2026年度は353人）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://www.u-tokyo.ac.jp/content/400303085.pdf",
      "https://www.u-tokyo.ac.jp/ja/admissions/undergraduate/e01_02_01.html",
      "https://search.keinet.ne.jp/1120/general/border_rate",
      "https://search.keinet.ne.jp/1120/general/exam_subject",
      "https://search.keinet.ne.jp/1120/general/exam_result"
    ]
  },
  {
    "id": "tokyo-bun3",
    "univ": "東京大学",
    "univShort": "東大",
    "faculty": "文科三類",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "科類別募集（前期）",
    "quota": 453,
    "quotaNote": "入学後2年間は教養学部、3年次から進学選択で学部へ",
    "hensachi": 67.5,
    "kyoteRate": 85,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 550,
    "kyoteMax": 110,
    "nijiMax": 440,
    "kyoteBreakdown": "国200 地歴公民200(2科目) 数200 理100 外200 情報100（計1000→110換算）",
    "kyoteNote": "1000点満点を110点に圧縮",
    "nijiBreakdown": "国120・数80・地歴120(2科目)・外120",
    "nijiNote": "小論文・面接なし。国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 316.32,
        "avg": 339.1589
      },
      {
        "year": 2025,
        "min": 321.93,
        "avg": 344.1164
      }
    ],
    "suitedFor": [
      "2次の記述（国・地歴・英）で勝負したい人",
      "地歴2科目を深く論述できる人",
      "共テの比重が小さい方が良い人"
    ],
    "footnotes": [
      "第1段階選抜: 志願者が募集人員の約2.5倍に達した場合、共通テストの成績で実施（大学公表の予定倍率）",
      "共通テスト1000点満点を110点に換算（圧縮配点）し、2次440点と合算して550点満点で判定",
      "合格最低点・平均点は大学公表（令和9年度募集要項 別紙）の550点満点ベース",
      "2027年度は募集人員が453人（2026年度は469人）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://www.u-tokyo.ac.jp/content/400303085.pdf",
      "https://www.u-tokyo.ac.jp/ja/admissions/undergraduate/e01_02_01.html",
      "https://search.keinet.ne.jp/1120/general/border_rate",
      "https://search.keinet.ne.jp/1120/general/exam_subject",
      "https://search.keinet.ne.jp/1120/general/exam_result"
    ]
  },
  {
    "id": "tokyo-ri1",
    "univ": "東京大学",
    "univShort": "東大",
    "faculty": "理科一類",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "科類別募集（前期）",
    "quota": 1071,
    "quotaNote": "入学後2年間は教養学部、3年次から進学選択で学部へ",
    "hensachi": 67.5,
    "kyoteRate": 87,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 550,
    "kyoteMax": 110,
    "nijiMax": 440,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200 理200(2科目) 外200 情報100（計1000→110換算）",
    "kyoteNote": "1000点満点を110点に圧縮",
    "nijiBreakdown": "国80・数120・理120(2科目)・外120",
    "nijiNote": "小論文・面接なし。国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 303.39,
        "avg": 332.1105
      },
      {
        "year": 2025,
        "min": 321,
        "avg": 348.8619
      }
    ],
    "suitedFor": [
      "2次の数・理・英で得点を積める人",
      "国語記述にも対応できる理系",
      "共テの比重が小さい方が良い人"
    ],
    "footnotes": [
      "第1段階選抜: 志願者が募集人員の約2.3倍に達した場合、共通テストの成績で実施（大学公表の予定倍率）",
      "共通テスト1000点満点を110点に換算（圧縮配点）し、2次440点と合算して550点満点で判定",
      "合格最低点・平均点は大学公表（令和9年度募集要項 別紙）の550点満点ベース",
      "2027年度は募集人員が1071人（2026年度は1108人）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://www.u-tokyo.ac.jp/content/400303085.pdf",
      "https://www.u-tokyo.ac.jp/ja/admissions/undergraduate/e01_02_01.html",
      "https://search.keinet.ne.jp/1120/general/border_rate",
      "https://search.keinet.ne.jp/1120/general/exam_subject",
      "https://search.keinet.ne.jp/1120/general/exam_result"
    ]
  },
  {
    "id": "tokyo-ri2",
    "univ": "東京大学",
    "univShort": "東大",
    "faculty": "理科二類",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "科類別募集（前期）",
    "quota": 514,
    "quotaNote": "入学後2年間は教養学部、3年次から進学選択で学部へ",
    "hensachi": 67.5,
    "kyoteRate": 87,
    "bairitsu": 3.2,
    "bairitsuYear": 2026,
    "totalMax": 550,
    "kyoteMax": 110,
    "nijiMax": 440,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200 理200(2科目) 外200 情報100（計1000→110換算）",
    "kyoteNote": "1000点満点を110点に圧縮",
    "nijiBreakdown": "国80・数120・理120(2科目)・外120",
    "nijiNote": "小論文・面接なし。国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 305,
        "avg": 326.4965
      },
      {
        "year": 2025,
        "min": 313.15,
        "avg": 333.2541
      }
    ],
    "suitedFor": [
      "2次の数・理・英で得点を積める人",
      "国語記述にも対応できる理系",
      "共テの比重が小さい方が良い人"
    ],
    "footnotes": [
      "第1段階選抜: 志願者が募集人員の約3.0倍に達した場合、共通テストの成績で実施（大学公表の予定倍率）",
      "共通テスト1000点満点を110点に換算（圧縮配点）し、2次440点と合算して550点満点で判定",
      "合格最低点・平均点は大学公表（令和9年度募集要項 別紙）の550点満点ベース",
      "2027年度は募集人員が514人（2026年度は532人）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://www.u-tokyo.ac.jp/content/400303085.pdf",
      "https://www.u-tokyo.ac.jp/ja/admissions/undergraduate/e01_02_01.html",
      "https://search.keinet.ne.jp/1120/general/border_rate",
      "https://search.keinet.ne.jp/1120/general/exam_subject",
      "https://search.keinet.ne.jp/1120/general/exam_result"
    ]
  },
  {
    "id": "tokyo-ri3",
    "univ": "東京大学",
    "univShort": "東大",
    "faculty": "理科三類",
    "category": "医",
    "isMedical": true,
    "quotaLabel": "科類別募集（前期）",
    "quota": 92,
    "quotaNote": "理科三類（主に医学部医学科へ進学）",
    "hensachi": 72.5,
    "kyoteRate": 90,
    "bairitsu": 3.9,
    "bairitsuYear": 2026,
    "totalMax": 550,
    "kyoteMax": 110,
    "nijiMax": 440,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200 理200(2科目) 外200 情報100（計1000→110換算）",
    "kyoteNote": "1000点満点を110点に圧縮",
    "nijiBreakdown": "国80・数120・理120(2科目)・外120",
    "nijiNote": "面接あり（配点なし・総合判定）。国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 346.09,
        "avg": 377.7881
      },
      {
        "year": 2025,
        "min": 368.67,
        "avg": 395.2677
      }
    ],
    "suitedFor": [
      "2次の数理英で高得点を安定させられる人",
      "面接で医学への適性を示せる人",
      "共テより記述力で差をつけたい人"
    ],
    "footnotes": [
      "第1段階選抜: 志願者が募集人員の約2.8倍に達した場合、共通テストの成績で実施（大学公表の予定倍率）",
      "共通テスト1000点満点を110点に換算（圧縮配点）し、2次440点と合算して550点満点で判定",
      "合格最低点・平均点は大学公表（令和9年度募集要項 別紙）の550点満点ベース",
      "面接（配点なし）を含めて総合判定。面接の結果により学力試験の得点にかかわらず不合格となりうる。面接評価は非開示",
      "2027年度は募集人員が92人（2026年度は97人）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://www.u-tokyo.ac.jp/content/400303085.pdf",
      "https://www.u-tokyo.ac.jp/ja/admissions/undergraduate/e01_02_01.html",
      "https://search.keinet.ne.jp/1120/general/border_rate",
      "https://search.keinet.ne.jp/1120/general/exam_subject",
      "https://search.keinet.ne.jp/1120/general/exam_result"
    ]
  },
  {
    "id": "kyoto-ih-bun",
    "univ": "京都大学",
    "univShort": "京大",
    "faculty": "総合人間学部（文系）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "一般選抜 前期日程（文系）",
    "quota": 62,
    "quotaNote": "総合人間学科 文系区分",
    "hensachi": 67.5,
    "kyoteRate": 90,
    "bairitsu": 4.3,
    "bairitsuYear": 2026,
    "totalMax": 825,
    "kyoteMax": 175,
    "nijiMax": 650,
    "kyoteBreakdown": "地歴公民50 理100 情報25（計175）／国・数・外は第1段階選抜のみに利用",
    "kyoteNote": "共テの得点対象は175点のみ。理科は基礎2科目、または専門2科目の場合200→100に換算",
    "nijiBreakdown": "国150・数200・地歴100・外200",
    "nijiNote": "国語記述・地歴論述あり。文系で数学200点",
    "results": [
      {
        "year": 2026,
        "min": 530.5,
        "avg": 564.2
      },
      {
        "year": 2025,
        "min": 510.82,
        "avg": 550.16
      }
    ],
    "suitedFor": [
      "文系でも数学200点で戦える人",
      "英語200点で稼げる人",
      "2次の記述で逆転したい人"
    ],
    "footnotes": [
      "第1段階選抜: 文系区分の募集人員の約3.5倍を超えた場合、共通テスト（950点満点）で実施",
      "共テの英・数・国は第1段階選抜のみに使い、最終合否の得点には含まない",
      "2026年度の合格最低点・平均点は大学公表（京都大学案内2027の入試データ）とKei-Net掲載値で一致。2025年度はKei-Net掲載値。配点と同じ満点ベース",
      "志願倍率は2026年度の志願者数264人÷募集人員62人で算出"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/KU2027_page_66_70-867730b6960c538cb5395165666bc237.pdf",
      "https://passnavi.obunsha.co.jp/univ/0560/bairitsu/"
    ]
  },
  {
    "id": "kyoto-ih-ri",
    "univ": "京都大学",
    "univShort": "京大",
    "faculty": "総合人間学部（理系）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "一般選抜 前期日程（理系）",
    "quota": 53,
    "quotaNote": "総合人間学科 理系区分",
    "hensachi": 65,
    "kyoteRate": 88,
    "bairitsu": 3.6,
    "bairitsuYear": 2026,
    "totalMax": 825,
    "kyoteMax": 125,
    "nijiMax": 700,
    "kyoteBreakdown": "地歴公民100 情報25（計125）／国・数・理・外は第1段階選抜のみに利用",
    "kyoteNote": "共テの得点対象は125点のみ（2次比率が非常に高い）",
    "nijiBreakdown": "国150・数200・理200(2科目)・外150",
    "nijiNote": "国語記述あり。面接・小論文なし",
    "results": [
      {
        "year": 2026,
        "min": 454,
        "avg": 500.71
      },
      {
        "year": 2025,
        "min": 487.75,
        "avg": 533.88
      }
    ],
    "suitedFor": [
      "2次の数学・理科で勝負したい人",
      "共テは地歴公民で確実に稼げる人",
      "文理の枠を越えて学びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 理系区分の募集人員の約3.5倍を超えた場合、共通テスト（950点満点）で実施",
      "共テの英・数・国・理は第1段階選抜のみに使い、最終合否の得点には含まない",
      "2026年度の合格最低点・平均点は大学公表（京都大学案内2027の入試データ）とKei-Net掲載値で一致。2025年度はKei-Net掲載値。配点と同じ満点ベース",
      "志願倍率は2026年度の志願者数190人÷募集人員53人で算出"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/KU2027_page_66_70-867730b6960c538cb5395165666bc237.pdf",
      "https://passnavi.obunsha.co.jp/univ/0560/bairitsu/"
    ]
  },
  {
    "id": "kyoto-edu-bun",
    "univ": "京都大学",
    "univShort": "京大",
    "faculty": "教育学部 教育科学科（文系）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "一般選抜 前期日程（文系）",
    "quota": 44,
    "quotaNote": "教育科学科 文系区分",
    "hensachi": 65,
    "kyoteRate": 84,
    "bairitsu": 3.8,
    "bairitsuYear": 2026,
    "totalMax": 915,
    "kyoteMax": 265,
    "nijiMax": 650,
    "kyoteBreakdown": "国50 地歴公民50 数50 理50 外50 情報15（計265）",
    "kyoteNote": "英語はR150:L50に換算して利用",
    "nijiBreakdown": "国200・数150・地歴100・外200",
    "nijiNote": "国語200点で記述の比重が大きい。地歴論述あり",
    "results": [
      {
        "year": 2026,
        "min": 564.66,
        "avg": 598.22
      },
      {
        "year": 2025,
        "min": 571.08,
        "avg": 612.23
      }
    ],
    "suitedFor": [
      "国語・英語200点ずつで稼げる人",
      "記述・論述の文章力に自信がある人",
      "共テ6教科を均等に固めた人"
    ],
    "footnotes": [
      "第1段階選抜: 文系区分の募集人員の約3.5倍を超えた場合、共通テストの成績で実施",
      "2026年度の合格最低点・平均点は大学公表（京都大学案内2027の入試データ）とKei-Net掲載値で一致。2025年度はKei-Net掲載値。配点と同じ満点ベース",
      "志願倍率は2026年度の志願者数169人÷募集人員44人で算出"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/KU2027_page_66_70-867730b6960c538cb5395165666bc237.pdf",
      "https://passnavi.obunsha.co.jp/univ/0560/bairitsu/"
    ]
  },
  {
    "id": "kyoto-edu-ri",
    "univ": "京都大学",
    "univShort": "京大",
    "faculty": "教育学部 教育科学科（理系）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "一般選抜 前期日程（理系）",
    "quota": 10,
    "quotaNote": "教育科学科 理系区分（少人数）",
    "hensachi": 62.5,
    "kyoteRate": 84,
    "bairitsu": 3.8,
    "bairitsuYear": 2026,
    "totalMax": 915,
    "kyoteMax": 265,
    "nijiMax": 650,
    "kyoteBreakdown": "国50 地歴公民50 数50 理50 外50 情報15（計265）",
    "kyoteNote": "英語はR150:L50に換算して利用",
    "nijiBreakdown": "国150・数200・理100・外200",
    "nijiNote": "国語記述あり。理科は100点と小さめ",
    "results": [
      {
        "year": 2026,
        "min": 523.18,
        "avg": 565.42
      },
      {
        "year": 2025,
        "min": 603.8,
        "avg": 644.32
      }
    ],
    "suitedFor": [
      "数学・英語200点ずつで稼げる人",
      "理系だが国語記述も得意な人",
      "募集10人の少数枠に挑める人"
    ],
    "footnotes": [
      "第1段階選抜: 理系区分の募集人員の約3.5倍を超えた場合、共通テストの成績で実施",
      "募集人員10人と少なく、年度による最低点の変動が大きい",
      "2026年度の合格最低点・平均点は大学公表（京都大学案内2027の入試データ）とKei-Net掲載値で一致。2025年度はKei-Net掲載値。配点と同じ満点ベース",
      "志願倍率は2026年度の志願者数38人÷募集人員10人で算出"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/KU2027_page_66_70-867730b6960c538cb5395165666bc237.pdf",
      "https://passnavi.obunsha.co.jp/univ/0560/bairitsu/"
    ]
  },
  {
    "id": "kyoto-econ-ri",
    "univ": "京都大学",
    "univShort": "京大",
    "faculty": "経済学部（理系）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "一般選抜 前期日程（理系）",
    "quota": 25,
    "quotaNote": "経済経営学科 理系型",
    "hensachi": 65,
    "kyoteRate": 84,
    "bairitsu": 4.4,
    "bairitsuYear": 2026,
    "totalMax": 950,
    "kyoteMax": 300,
    "nijiMax": 650,
    "kyoteBreakdown": "国50 地歴公民50 数50 理50 外50 情報50（計300）",
    "kyoteNote": "共テは300点満点（英語はR150:L50に換算）",
    "nijiBreakdown": "国150・数300・外200",
    "nijiNote": "2次に理科なし。数学300点で配点最大",
    "results": [
      {
        "year": 2026,
        "min": 555.62,
        "avg": 603.06
      },
      {
        "year": 2025,
        "min": 653.45,
        "avg": 690.93
      }
    ],
    "suitedFor": [
      "数学300点で大きく差をつけたい人",
      "2次に理科を使わず受けたい理系",
      "英語・国語の記述も対応できる人"
    ],
    "footnotes": [
      "第1段階選抜: 理系区分の募集人員の約3.5倍を超えた場合、共通テスト（900点満点）で実施",
      "2026年度の合格最低点・平均点は大学公表（京都大学案内2027の入試データ）とKei-Net掲載値で一致。2025年度はKei-Net掲載値。配点と同じ満点ベース",
      "志願倍率は2026年度の志願者数111人÷募集人員25人で算出"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/KU2027_page_66_70-867730b6960c538cb5395165666bc237.pdf",
      "https://passnavi.obunsha.co.jp/univ/0560/bairitsu/"
    ]
  },
  {
    "id": "kyoto-eng-civil",
    "univ": "京都大学",
    "univShort": "京大",
    "faculty": "工学部 地球工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科別募集（工学部一括の受入目安）",
    "quota": 175,
    "quotaNote": "工学部は学部一括の募集人員（914人）で、地球工学科は2027年度受入予定数175人（2026年度は159人）",
    "hensachi": 65,
    "kyoteRate": 83,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 1025,
    "kyoteMax": 225,
    "nijiMax": 800,
    "kyoteBreakdown": "国25 地歴公民50 数25 理25(物理必須) 外50 情報50（計225）",
    "kyoteNote": "共テは225点満点（工学部共通）",
    "nijiBreakdown": "国100・数250・理250(物理・化学)・外200",
    "nijiNote": "国語記述あり（100点）。理科は物理・化学指定。面接・小論文なし",
    "results": [
      {
        "year": 2026,
        "min": 581.2,
        "avg": 612.79
      },
      {
        "year": 2025,
        "min": 636.9,
        "avg": 664.37
      }
    ],
    "suitedFor": [
      "数学・物理化学の記述で得点できる人",
      "インフラ・資源・環境に関心がある人",
      "共テ情報Ⅰ・地歴公民も取れる人"
    ],
    "footnotes": [
      "第1段階選抜: 工学部全体の志願者が募集人員の約3.0倍を超えた場合に実施",
      "共通テストの理科は物理の選択が必須",
      "2026年度の合格最低点・平均点は大学公表（京都大学案内2027の入試データ）とKei-Net掲載値で一致。2025年度はKei-Net掲載値。配点と同じ満点ベース",
      "志願倍率は2026年度の学科別志願者数401人（Kei-Net掲載）÷2026年度受入予定数159人（大学公表）で算出",
      "2027年度の受入予定数175人は外国人留学生枠（国際コース）30人以内を含む（Kei-Net掲載）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/KU2027_page_66_70-867730b6960c538cb5395165666bc237.pdf"
    ]
  },
  {
    "id": "kyoto-eng-arch",
    "univ": "京都大学",
    "univShort": "京大",
    "faculty": "工学部 建築学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科別募集（工学部一括の受入目安）",
    "quota": 77,
    "quotaNote": "工学部は学部一括の募集人員（914人）で、建築学科は2027年度受入予定数77人（2026年度は79人）",
    "hensachi": 65,
    "kyoteRate": 85,
    "bairitsu": 3.7,
    "bairitsuYear": 2026,
    "totalMax": 1025,
    "kyoteMax": 225,
    "nijiMax": 800,
    "kyoteBreakdown": "国25 地歴公民50 数25 理25(物理必須) 外50 情報50（計225）",
    "kyoteNote": "共テは225点満点（工学部共通）",
    "nijiBreakdown": "国100・数250・理250(物理・化学)・外200",
    "nijiNote": "国語記述あり（100点）。理科は物理・化学指定。面接・小論文なし",
    "results": [
      {
        "year": 2026,
        "min": 596.32,
        "avg": 639.63
      },
      {
        "year": 2025,
        "min": 648.45,
        "avg": 688.39
      }
    ],
    "suitedFor": [
      "数学・物理の記述で得点できる人",
      "設計と工学の両面に関心がある人",
      "共テでも高得点を揃えられる人"
    ],
    "footnotes": [
      "第1段階選抜: 工学部全体の志願者が募集人員の約3.0倍を超えた場合に実施",
      "共通テストの理科は物理の選択が必須",
      "2026年度の合格最低点・平均点は大学公表（京都大学案内2027の入試データ）とKei-Net掲載値で一致。2025年度はKei-Net掲載値。配点と同じ満点ベース",
      "志願倍率は2026年度の学科別志願者数289人（Kei-Net掲載）÷2026年度受入予定数79人（大学公表）で算出"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/KU2027_page_66_70-867730b6960c538cb5395165666bc237.pdf"
    ]
  },
  {
    "id": "kyoto-eng-phys",
    "univ": "京都大学",
    "univShort": "京大",
    "faculty": "工学部 物理工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科別募集（工学部一括の受入目安）",
    "quota": 225,
    "quotaNote": "工学部は学部一括の募集人員（914人）で、物理工学科は2027年度受入予定数225人（2026年度は228人）",
    "hensachi": 65,
    "kyoteRate": 85,
    "bairitsu": 3.8,
    "bairitsuYear": 2026,
    "totalMax": 1025,
    "kyoteMax": 225,
    "nijiMax": 800,
    "kyoteBreakdown": "国25 地歴公民50 数25 理25(物理必須) 外50 情報50（計225）",
    "kyoteNote": "共テは225点満点（工学部共通）",
    "nijiBreakdown": "国100・数250・理250(物理・化学)・外200",
    "nijiNote": "国語記述あり（100点）。理科は物理・化学指定。面接・小論文なし",
    "results": [
      {
        "year": 2026,
        "min": 615.33,
        "avg": 656.43
      },
      {
        "year": 2025,
        "min": 665.57,
        "avg": 704
      }
    ],
    "suitedFor": [
      "物理・数学の記述で稼げる人",
      "機械・材料・宇宙など幅広く学びたい人",
      "2次比率の高い試験で勝負したい人"
    ],
    "footnotes": [
      "第1段階選抜: 工学部全体の志願者が募集人員の約3.0倍を超えた場合に実施",
      "共通テストの理科は物理の選択が必須",
      "2026年度の合格最低点・平均点は大学公表（京都大学案内2027の入試データ）とKei-Net掲載値で一致。2025年度はKei-Net掲載値。配点と同じ満点ベース",
      "志願倍率は2026年度の学科別志願者数868人（Kei-Net掲載）÷2026年度受入予定数228人（大学公表）で算出"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/KU2027_page_66_70-867730b6960c538cb5395165666bc237.pdf"
    ]
  },
  {
    "id": "kyoto-eng-ee",
    "univ": "京都大学",
    "univShort": "京大",
    "faculty": "工学部 電気電子工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科別募集（工学部一括の受入目安）",
    "quota": 128,
    "quotaNote": "工学部は学部一括の募集人員（914人）で、電気電子工学科は2027年度受入予定数128人（2026年度は136人）",
    "hensachi": 65,
    "kyoteRate": 84,
    "bairitsu": 3.2,
    "bairitsuYear": 2026,
    "totalMax": 1025,
    "kyoteMax": 225,
    "nijiMax": 800,
    "kyoteBreakdown": "国25 地歴公民50 数25 理25(物理必須) 外50 情報50（計225）",
    "kyoteNote": "共テは225点満点（工学部共通）",
    "nijiBreakdown": "国100・数250・理250(物理・化学)・外200",
    "nijiNote": "国語記述あり（100点）。理科は物理・化学指定。面接・小論文なし",
    "results": [
      {
        "year": 2026,
        "min": 602.15,
        "avg": 640.52
      },
      {
        "year": 2025,
        "min": 658.61,
        "avg": 691.05
      }
    ],
    "suitedFor": [
      "数学・物理の記述で得点できる人",
      "電気・電子・半導体に関心がある人",
      "2次で共テの失点を挽回したい人"
    ],
    "footnotes": [
      "第1段階選抜: 工学部全体の志願者が募集人員の約3.0倍を超えた場合に実施",
      "共通テストの理科は物理の選択が必須",
      "2026年度の合格最低点・平均点は大学公表（京都大学案内2027の入試データ）とKei-Net掲載値で一致。2025年度はKei-Net掲載値。配点と同じ満点ベース",
      "志願倍率は2026年度の学科別志願者数440人（Kei-Net掲載）÷2026年度受入予定数136人（大学公表）で算出"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/KU2027_page_66_70-867730b6960c538cb5395165666bc237.pdf"
    ]
  },
  {
    "id": "kyoto-eng-chem",
    "univ": "京都大学",
    "univShort": "京大",
    "faculty": "工学部 理工化学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科別募集（工学部一括の受入目安）",
    "quota": 215,
    "quotaNote": "工学部は学部一括の募集人員（914人）で、理工化学科は2027年度受入予定数215人（2026年度は215人）",
    "hensachi": 62.5,
    "kyoteRate": 83,
    "bairitsu": 1.6,
    "bairitsuYear": 2026,
    "totalMax": 1025,
    "kyoteMax": 225,
    "nijiMax": 800,
    "kyoteBreakdown": "国25 地歴公民50 数25 理25(物理必須) 外50 情報50（計225）",
    "kyoteNote": "共テは225点満点（工学部共通）",
    "nijiBreakdown": "国100・数250・理250(物理・化学)・外200",
    "nijiNote": "国語記述あり（100点）。理科は物理・化学指定。面接・小論文なし",
    "results": [
      {
        "year": 2026,
        "min": 581.15,
        "avg": 612.41
      },
      {
        "year": 2025,
        "min": 633.82,
        "avg": 658.49
      }
    ],
    "suitedFor": [
      "化学・数学の記述で得点できる人",
      "化学を工学に生かしたい人",
      "2次比率の高い試験で勝負したい人"
    ],
    "footnotes": [
      "第1段階選抜: 工学部全体の志願者が募集人員の約3.0倍を超えた場合に実施",
      "共通テストの理科は物理の選択が必須",
      "2026年度の合格最低点・平均点は大学公表（京都大学案内2027の入試データ）とKei-Net掲載値で一致。2025年度はKei-Net掲載値。配点と同じ満点ベース",
      "志願倍率は2026年度の学科別志願者数349人（Kei-Net掲載）÷2026年度受入予定数215人（大学公表）で算出",
      "旧称は工業化学科"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/KU2027_page_66_70-867730b6960c538cb5395165666bc237.pdf"
    ]
  },
  {
    "id": "kyoto-agr-bio",
    "univ": "京都大学",
    "univShort": "京大",
    "faculty": "農学部 資源生物科学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科別募集（農学部一括の受入目安）",
    "quota": 91,
    "quotaNote": "農学部の募集人員274人のうち資源生物科学科の受入予定数91人（2027年度）",
    "hensachi": 65,
    "kyoteRate": 84,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 1050,
    "kyoteMax": 350,
    "nijiMax": 700,
    "kyoteBreakdown": "国70 地歴公民100 数50 理50 外50 情報30（計350）",
    "kyoteNote": "共テは350点満点（英語はR150:L50に換算）。地歴公民の配点が大きい",
    "nijiBreakdown": "国100・数200・理200(物・化・生・地から2科目)・外200",
    "nijiNote": "国語記述あり（100点）。面接・小論文なし",
    "results": [
      {
        "year": 2026,
        "min": 629.98,
        "avg": 675.58
      },
      {
        "year": 2025,
        "min": 661.55,
        "avg": 705.13
      }
    ],
    "suitedFor": [
      "生物・化学の2次記述で稼げる人",
      "共テ地歴公民100点も取れる人",
      "農・生物資源に関心がある人"
    ],
    "footnotes": [
      "第1段階選抜: 農学部全体の志願者が募集人員の約3.5倍を超えた場合、共通テストの成績で実施",
      "合格最低点・平均点は農学部全体の値（学科別は非公表）。2026年度は大学公表値とKei-Net掲載値で一致、2025年度はKei-Net掲載値",
      "志願倍率は農学部全体（2026年度 志願者825人÷募集人員275人）の値。学科別志願者数は非公表のため学科の倍率ではない"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/KU2027_page_66_70-867730b6960c538cb5395165666bc237.pdf",
      "https://passnavi.obunsha.co.jp/univ/0560/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/1300/nyushi/heikin/nou/"
    ]
  },
  {
    "id": "kyoto-agr-life",
    "univ": "京都大学",
    "univShort": "京大",
    "faculty": "農学部 応用生命科学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科別募集（農学部一括の受入目安）",
    "quota": 43,
    "quotaNote": "農学部の募集人員274人のうち応用生命科学科の受入予定数43人（2027年度）",
    "hensachi": 65,
    "kyoteRate": 84,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 1050,
    "kyoteMax": 350,
    "nijiMax": 700,
    "kyoteBreakdown": "国70 地歴公民100 数50 理50 外50 情報30（計350）",
    "kyoteNote": "共テは350点満点（英語はR150:L50に換算）。地歴公民の配点が大きい",
    "nijiBreakdown": "国100・数200・理200(物・化・生・地から2科目)・外200",
    "nijiNote": "国語記述あり（100点）。面接・小論文なし",
    "results": [
      {
        "year": 2026,
        "min": 629.98,
        "avg": 675.58
      },
      {
        "year": 2025,
        "min": 661.55,
        "avg": 705.13
      }
    ],
    "suitedFor": [
      "化学・生物の記述で得点できる人",
      "共テの比率が高めでも安定する人",
      "生命科学を応用したい人"
    ],
    "footnotes": [
      "第1段階選抜: 農学部全体の志願者が募集人員の約3.5倍を超えた場合、共通テストの成績で実施",
      "合格最低点・平均点は農学部全体の値（学科別は非公表）。2026年度は大学公表値とKei-Net掲載値で一致、2025年度はKei-Net掲載値",
      "志願倍率は農学部全体（2026年度 志願者825人÷募集人員275人）の値。学科別志願者数は非公表のため学科の倍率ではない"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/KU2027_page_66_70-867730b6960c538cb5395165666bc237.pdf",
      "https://passnavi.obunsha.co.jp/univ/0560/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/1300/nyushi/heikin/nou/"
    ]
  },
  {
    "id": "kyoto-agr-env",
    "univ": "京都大学",
    "univShort": "京大",
    "faculty": "農学部 地域環境工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科別募集（農学部一括の受入目安）",
    "quota": 34,
    "quotaNote": "農学部の募集人員274人のうち地域環境工学科の受入予定数34人（2027年度）",
    "hensachi": 62.5,
    "kyoteRate": 83,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 1050,
    "kyoteMax": 350,
    "nijiMax": 700,
    "kyoteBreakdown": "国70 地歴公民100 数50 理50 外50 情報30（計350）",
    "kyoteNote": "共テは350点満点（英語はR150:L50に換算）。地歴公民の配点が大きい",
    "nijiBreakdown": "国100・数200・理200(物・化・生・地から2科目)・外200",
    "nijiNote": "国語記述あり（100点）。面接・小論文なし",
    "results": [
      {
        "year": 2026,
        "min": 629.98,
        "avg": 675.58
      },
      {
        "year": 2025,
        "min": 661.55,
        "avg": 705.13
      }
    ],
    "suitedFor": [
      "数学・物理の記述で得点できる人",
      "共テ地歴公民100点も取れる人",
      "農業土木・環境に関心がある人"
    ],
    "footnotes": [
      "第1段階選抜: 農学部全体の志願者が募集人員の約3.5倍を超えた場合、共通テストの成績で実施",
      "合格最低点・平均点は農学部全体の値（学科別は非公表）。2026年度は大学公表値とKei-Net掲載値で一致、2025年度はKei-Net掲載値",
      "志願倍率は農学部全体（2026年度 志願者825人÷募集人員275人）の値。学科別志願者数は非公表のため学科の倍率ではない"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/KU2027_page_66_70-867730b6960c538cb5395165666bc237.pdf",
      "https://passnavi.obunsha.co.jp/univ/0560/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/1300/nyushi/heikin/nou/"
    ]
  },
  {
    "id": "kyoto-agr-econ",
    "univ": "京都大学",
    "univShort": "京大",
    "faculty": "農学部 食料・環境経済学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科別募集（農学部一括の受入目安）",
    "quota": 29,
    "quotaNote": "農学部の募集人員274人のうち食料・環境経済学科の受入予定数29人（2027年度）",
    "hensachi": 62.5,
    "kyoteRate": 82,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 1050,
    "kyoteMax": 350,
    "nijiMax": 700,
    "kyoteBreakdown": "国70 地歴公民100 数50 理50 外50 情報30（計350）",
    "kyoteNote": "共テは350点満点（英語はR150:L50に換算）。地歴公民の配点が大きい",
    "nijiBreakdown": "国100・数200・理200(物・化・生・地から2科目)・外200",
    "nijiNote": "国語記述あり（100点）。面接・小論文なし",
    "results": [
      {
        "year": 2026,
        "min": 629.98,
        "avg": 675.58
      },
      {
        "year": 2025,
        "min": 661.55,
        "avg": 705.13
      }
    ],
    "suitedFor": [
      "理系科目で経済学を学びたい人",
      "共テ地歴公民100点を稼げる人",
      "食料・環境問題に関心がある人"
    ],
    "footnotes": [
      "第1段階選抜: 農学部全体の志願者が募集人員の約3.5倍を超えた場合、共通テストの成績で実施",
      "合格最低点・平均点は農学部全体の値（学科別は非公表）。2026年度は大学公表値とKei-Net掲載値で一致、2025年度はKei-Net掲載値",
      "志願倍率は農学部全体（2026年度 志願者825人÷募集人員275人）の値。学科別志願者数は非公表のため学科の倍率ではない"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/KU2027_page_66_70-867730b6960c538cb5395165666bc237.pdf",
      "https://passnavi.obunsha.co.jp/univ/0560/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/1300/nyushi/heikin/nou/"
    ]
  },
  {
    "id": "kyoto-agr-forest",
    "univ": "京都大学",
    "univShort": "京大",
    "faculty": "農学部 森林科学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科別募集（農学部一括の受入目安）",
    "quota": 47,
    "quotaNote": "農学部の募集人員274人のうち森林科学科の受入予定数47人（2027年度）",
    "hensachi": 62.5,
    "kyoteRate": 83,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 1050,
    "kyoteMax": 350,
    "nijiMax": 700,
    "kyoteBreakdown": "国70 地歴公民100 数50 理50 外50 情報30（計350）",
    "kyoteNote": "共テは350点満点（英語はR150:L50に換算）。地歴公民の配点が大きい",
    "nijiBreakdown": "国100・数200・理200(物・化・生・地から2科目)・外200",
    "nijiNote": "国語記述あり（100点）。面接・小論文なし",
    "results": [
      {
        "year": 2026,
        "min": 629.98,
        "avg": 675.58
      },
      {
        "year": 2025,
        "min": 661.55,
        "avg": 705.13
      }
    ],
    "suitedFor": [
      "理科2科目を記述で解ける人",
      "共テ地歴公民100点も取れる人",
      "森林・木材・生態系に関心がある人"
    ],
    "footnotes": [
      "第1段階選抜: 農学部全体の志願者が募集人員の約3.5倍を超えた場合、共通テストの成績で実施",
      "合格最低点・平均点は農学部全体の値（学科別は非公表）。2026年度は大学公表値とKei-Net掲載値で一致、2025年度はKei-Net掲載値",
      "志願倍率は農学部全体（2026年度 志願者825人÷募集人員275人）の値。学科別志願者数は非公表のため学科の倍率ではない"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/KU2027_page_66_70-867730b6960c538cb5395165666bc237.pdf",
      "https://passnavi.obunsha.co.jp/univ/0560/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/1300/nyushi/heikin/nou/"
    ]
  },
  {
    "id": "kyoto-agr-food",
    "univ": "京都大学",
    "univShort": "京大",
    "faculty": "農学部 食品生物科学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科別募集（農学部一括の受入目安）",
    "quota": 30,
    "quotaNote": "農学部の募集人員274人のうち食品生物科学科の受入予定数30人（2027年度）",
    "hensachi": 65,
    "kyoteRate": 84,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 1050,
    "kyoteMax": 350,
    "nijiMax": 700,
    "kyoteBreakdown": "国70 地歴公民100 数50 理50 外50 情報30（計350）",
    "kyoteNote": "共テは350点満点（英語はR150:L50に換算）。地歴公民の配点が大きい",
    "nijiBreakdown": "国100・数200・理200(物・化・生・地から2科目)・外200",
    "nijiNote": "国語記述あり（100点）。面接・小論文なし",
    "results": [
      {
        "year": 2026,
        "min": 629.98,
        "avg": 675.58
      },
      {
        "year": 2025,
        "min": 661.55,
        "avg": 705.13
      }
    ],
    "suitedFor": [
      "化学・生物の記述で得点できる人",
      "共テの比率が高めでも安定する人",
      "食品科学に関心がある人"
    ],
    "footnotes": [
      "第1段階選抜: 農学部全体の志願者が募集人員の約3.5倍を超えた場合、共通テストの成績で実施",
      "合格最低点・平均点は農学部全体の値（学科別は非公表）。2026年度は大学公表値とKei-Net掲載値で一致、2025年度はKei-Net掲載値",
      "志願倍率は農学部全体（2026年度 志願者825人÷募集人員275人）の値。学科別志願者数は非公表のため学科の倍率ではない"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/KU2027_page_66_70-867730b6960c538cb5395165666bc237.pdf",
      "https://passnavi.obunsha.co.jp/univ/0560/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/1300/nyushi/heikin/nou/"
    ]
  },
  {
    "id": "kyoto-med-hs",
    "univ": "京都大学",
    "univShort": "京大",
    "faculty": "医学部 人間健康科学科",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "一般選抜 前期日程",
    "quota": 66,
    "quotaNote": "2027年度募集人員（2026年度は70人）",
    "hensachi": 60,
    "kyoteRate": 77,
    "bairitsu": 3.5,
    "bairitsuYear": 2026,
    "totalMax": 1025,
    "kyoteMax": 275,
    "nijiMax": 750,
    "kyoteBreakdown": "国50 地歴公民50 数50 理50 外50 情報25（計275）",
    "kyoteNote": "英語はR150:L50に換算して利用",
    "nijiBreakdown": "国150・数200・理200・外200",
    "nijiNote": "国語記述あり。一般選抜に面接・小論文なし",
    "results": [
      {
        "year": 2026,
        "min": 518.5,
        "avg": 561.91
      },
      {
        "year": 2025,
        "min": 568.33,
        "avg": 604.45
      }
    ],
    "suitedFor": [
      "数・理・英を2次で200点ずつ取れる人",
      "医療系を研究的に学びたい人",
      "共テ比率が低い試験で挽回したい人"
    ],
    "footnotes": [
      "第1段階選抜: 学科の募集人員の約3.5倍を超えた場合、共通テストの成績で実施",
      "2次理科の科目指定は要項で確認",
      "2026年度の合格最低点・平均点は大学公表（京都大学案内2027の入試データ）とKei-Net掲載値で一致。2025年度はKei-Net掲載値。配点と同じ満点ベース",
      "志願倍率は2026年度の志願者数244人÷募集人員70人で算出"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/KU2027_page_66_70-867730b6960c538cb5395165666bc237.pdf",
      "https://passnavi.obunsha.co.jp/univ/0560/bairitsu/"
    ]
  },
  {
    "id": "kyoto-let",
    "univ": "京都大学",
    "univShort": "京大",
    "faculty": "文学部 人文学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "一般選抜 前期日程",
    "quota": 210,
    "quotaNote": "",
    "hensachi": 67.5,
    "kyoteRate": 84,
    "bairitsu": 3.2,
    "bairitsuYear": 2026,
    "totalMax": 750,
    "kyoteMax": 250,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 地歴公民50 数50 理50 外50 情報15（計265→250換算）",
    "kyoteNote": "265点満点を250点に換算",
    "nijiBreakdown": "国150・数100・地歴100・外150",
    "nijiNote": "国語記述・地歴論述あり",
    "results": [
      {
        "year": 2026,
        "min": 488.25,
        "avg": 518.97
      },
      {
        "year": 2025,
        "min": 497.79,
        "avg": 522.69
      }
    ],
    "suitedFor": [
      "国語・英語の記述力に自信がある人",
      "地歴の論述で得点できる人",
      "数学は標準レベルで戦いたい人"
    ],
    "footnotes": [
      "第1段階選抜: 募集人員の約3.5倍を超えた場合、共通テストの成績で実施",
      "合格最低点・平均点は河合塾Kei-Net掲載値（大学公表データの転載）。配点と同じ満点ベース"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf"
    ]
  },
  {
    "id": "kyoto-law",
    "univ": "京都大学",
    "univShort": "京大",
    "faculty": "法学部",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "一般選抜 前期日程",
    "quota": 310,
    "quotaNote": "外国学校出身者の選考（10人以内）を含む",
    "hensachi": 67.5,
    "kyoteRate": 84,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 885,
    "kyoteMax": 285,
    "nijiMax": 600,
    "kyoteBreakdown": "国200 地歴公民200 数200 理100 外200 情報50（計950→285換算）",
    "kyoteNote": "950点満点を285点に換算",
    "nijiBreakdown": "国150・数150・地歴100・外200",
    "nijiNote": "国語記述あり。小論文・面接なし",
    "results": [
      {
        "year": 2026,
        "min": 558.08,
        "avg": 601.63
      },
      {
        "year": 2025,
        "min": 568.38,
        "avg": 605.65
      }
    ],
    "suitedFor": [
      "英語の配点が大きい試験が得意な人",
      "数学も150点分しっかり取れる文系",
      "共テ全教科を高水準で揃えられる人"
    ],
    "footnotes": [
      "第1段階選抜: 募集人員の約3.5倍を超えた場合、共通テストの成績（950点満点）で実施",
      "合格最低点・平均点は河合塾Kei-Net掲載値（大学公表データの転載）。配点と同じ満点ベース",
      "志願倍率は2026年度の志願者数837人÷募集人員300人で算出"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf"
    ]
  },
  {
    "id": "kyoto-econ-bun",
    "univ": "京都大学",
    "univShort": "京大",
    "faculty": "経済学部（文系）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "一般選抜 前期日程",
    "quota": 190,
    "quotaNote": "経済経営学科 文系型。外国学校出身者の選考（10人以内）を含む",
    "hensachi": 67.5,
    "kyoteRate": 84,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 850,
    "kyoteMax": 300,
    "nijiMax": 550,
    "kyoteBreakdown": "国50 地歴公民50 数50 理50 外50 情報50（計300）",
    "kyoteNote": "共テは300点満点",
    "nijiBreakdown": "国150・数150・地歴100・外150",
    "nijiNote": "国語記述あり。小論文・面接なし",
    "results": [
      {
        "year": 2026,
        "min": 555.75,
        "avg": 594.27
      },
      {
        "year": 2025,
        "min": 552.75,
        "avg": 586.5
      }
    ],
    "suitedFor": [
      "数学150点分で差をつけたい文系",
      "英・国・数をバランス良く書ける人",
      "共テ6教科を均等に固めた人"
    ],
    "footnotes": [
      "第1段階選抜: 募集人員の約3.5倍を超えた場合、共通テストの成績で実施",
      "合格最低点・平均点は河合塾Kei-Net掲載値（大学公表データの転載）。配点と同じ満点ベース",
      "志願倍率は2026年度の志願者数543人÷募集人員180人で算出"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf"
    ]
  },
  {
    "id": "kyoto-sci",
    "univ": "京都大学",
    "univShort": "京大",
    "faculty": "理学部 理学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "一般選抜 前期日程",
    "quota": 274,
    "quotaNote": "理学科一括募集",
    "hensachi": 65,
    "kyoteRate": 85,
    "bairitsu": 3.2,
    "bairitsuYear": 2026,
    "totalMax": 1225,
    "kyoteMax": 250,
    "nijiMax": 975,
    "kyoteBreakdown": "国50 地歴公民25 数50 理50 外50 情報25（計250）",
    "kyoteNote": "共テは250点満点（2次比率が高い）",
    "nijiBreakdown": "国150・数300・理300(2科目)・外225",
    "nijiNote": "国語記述あり。数学・理科の配点が大きい",
    "results": [
      {
        "year": 2026,
        "min": 730.25,
        "avg": 800.41
      },
      {
        "year": 2025,
        "min": 776.12,
        "avg": 844.25
      }
    ],
    "suitedFor": [
      "数学・理科300点ずつで勝負したい人",
      "共テより2次の記述で差をつけたい人",
      "分野を決めずに理学を学びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 募集人員の約3.0倍を超えた場合、共通テストの成績で実施",
      "合格最低点・平均点は河合塾Kei-Net掲載値（大学公表データの転載）。配点と同じ満点ベース"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf"
    ]
  },
  {
    "id": "kyoto-eng-info",
    "univ": "京都大学",
    "univShort": "京大",
    "faculty": "工学部 情報学科",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "学科別募集（工学部一括の受入目安）",
    "quota": 94,
    "quotaNote": "工学部は学部一括の募集人員（914人）で、情報学科は受入学生数の目安94人",
    "hensachi": 65,
    "kyoteRate": 86,
    "bairitsu": 4.1,
    "bairitsuYear": 2026,
    "totalMax": 1025,
    "kyoteMax": 225,
    "nijiMax": 800,
    "kyoteBreakdown": "国25 地歴公民50 数25 理25(物理必須) 外50 情報50（計225）",
    "kyoteNote": "共テは225点満点（工学部共通）",
    "nijiBreakdown": "国100・数250・理250(物理・化学)・外200",
    "nijiNote": "国語記述あり（100点）。理科は物理・化学指定",
    "results": [
      {
        "year": 2026,
        "min": 645.49,
        "avg": 694.29
      },
      {
        "year": 2025,
        "min": 707.52,
        "avg": 748.86
      }
    ],
    "suitedFor": [
      "数学・物理化学の記述で得点できる人",
      "共テ情報Ⅰ・地歴公民も取りこぼさない人",
      "2次比率の高い試験で逆転したい人"
    ],
    "footnotes": [
      "第1段階選抜: 工学部全体の志願者が募集人員の約3.0倍を超えた場合に実施",
      "共通テストの理科は物理の選択が必須",
      "共テ科目別配点は河合塾掲載値と大学要項PDF（表の文字列）から確認。要項原本で要確認",
      "合格最低点・平均点は河合塾Kei-Net掲載値（大学公表データの転載）。配点と同じ満点ベース",
      "志願倍率は2026年度志願者数400人÷2026年度受入目安97人（大学公表）で算出"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf"
    ]
  },
  {
    "id": "kyoto-med",
    "univ": "京都大学",
    "univShort": "京大",
    "faculty": "医学部 医学科",
    "category": "医",
    "isMedical": true,
    "quotaLabel": "一般選抜 前期日程",
    "quota": 100,
    "quotaNote": "令和9年度選抜要項では100人（入学定員増員を申請中で、認可時は変更）。河合塾は103人と表示",
    "hensachi": 70,
    "kyoteRate": 89,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 1275,
    "kyoteMax": 275,
    "nijiMax": 1000,
    "kyoteBreakdown": "国50 地歴公民50 数50 理50 外50 情報25（計275）",
    "kyoteNote": "共テは275点満点",
    "nijiBreakdown": "国150・数250・理300(2科目)・外300 ＋面接・本人記載書類",
    "nijiNote": "面接・書類あり（配点なし）。国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 876.62,
        "avg": 940.75
      },
      {
        "year": 2025,
        "min": 942.5,
        "avg": 992.65
      }
    ],
    "suitedFor": [
      "英語・理科300点ずつで高得点を取れる人",
      "国語記述まで含め全科目隙がない人",
      "面接で医師志望の経緯を語れる人"
    ],
    "footnotes": [
      "第1段階選抜: 共通テスト（1000点満点換算）700点以上の者から、募集人員の約3倍までを選抜",
      "面接・本人記載書類（受験に至るまでの経緯・志望理由）は配点なし",
      "合格最低点・平均点は河合塾Kei-Net掲載値（大学公表データの転載）。配点と同じ満点ベース",
      "志願倍率は2026年度の志願者数267人÷募集人員103人で算出"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf"
    ]
  },
  {
    "id": "kyoto-pharm",
    "univ": "京都大学",
    "univShort": "京大",
    "faculty": "薬学部",
    "category": "薬",
    "isMedical": false,
    "quotaLabel": "一般選抜 前期日程",
    "quota": 74,
    "quotaNote": "薬科学科(4年)・薬学科(6年)を一括募集、入学後に分属",
    "hensachi": 65,
    "kyoteRate": 83,
    "bairitsu": 3.1,
    "bairitsuYear": 2026,
    "totalMax": 920,
    "kyoteMax": 220,
    "nijiMax": 700,
    "kyoteBreakdown": "国40 地歴公民40 数40 理40 外40 情報20（計220）",
    "kyoteNote": "共テは220点満点",
    "nijiBreakdown": "国100・数200・理200(2科目)・外200",
    "nijiNote": "国語記述あり。小論文・面接なし",
    "results": [
      {
        "year": 2026,
        "min": 512.06,
        "avg": 566.09
      },
      {
        "year": 2025,
        "min": 551.23,
        "avg": 604.62
      }
    ],
    "suitedFor": [
      "2次の数・理・英で得点を稼げる人",
      "共テより記述力で勝負したい人",
      "創薬研究と薬剤師の両方に関心がある人"
    ],
    "footnotes": [
      "第1段階選抜: 募集人員の約3.5倍を超えた場合、共通テストの成績で実施",
      "合格最低点・平均点は河合塾Kei-Net掲載値（大学公表データの転載）。配点と同じ満点ベース"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1280/general/border_rate",
      "https://search.keinet.ne.jp/1280/general/exam_subject",
      "https://search.keinet.ne.jp/1280/general/exam_result",
      "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/senbatsuyokoR9_all-22d87b752c22c5b9d7bcb8ef94505625.pdf"
    ]
  },
  {
    "id": "osaka-hus-a",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "人間科学部 人間科学科（Aパターン）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "人間科学科（A・B合計）",
    "quota": 115,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 62.5,
    "kyoteRate": 84,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 1230,
    "kyoteMax": 630,
    "nijiMax": 600,
    "kyoteBreakdown": "国100 数100 外100(L25) 情報30 地歴・公民200(2科目) 理100(1科目)",
    "kyoteNote": "合計630点（共テ:2次≒1:1）",
    "nijiBreakdown": "国200・数200・英200",
    "nijiNote": "2次で国語・数学とも必須",
    "results": [
      {
        "year": 2026,
        "min": 891.56,
        "avg": 937.04
      },
      {
        "year": 2025,
        "min": 850.9,
        "avg": 899.6
      }
    ],
    "suitedFor": [
      "英・数・国の2次3教科型が得意な人",
      "共テ8科目を高水準でそろえられる人",
      "文理融合の学びに関心がある人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "合格最低点・平均点は人間科学科全体（A・Bパターン合算）の値",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）（募集人員115はA・B共通）",
      "Aパターン：歴公から2科目（200点）＋理科1科目（100点）／Bパターン：歴公1科目（100点）＋理科2科目（200点）",
      "理科を2科目受験した場合はBパターンで判定（ベネッセ掲載の要項記載）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=010",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/ningenkagaku/",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-hus-b",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "人間科学部 人間科学科（Bパターン）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "人間科学科（A・B合計）",
    "quota": 115,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 62.5,
    "kyoteRate": 84,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 1230,
    "kyoteMax": 630,
    "nijiMax": 600,
    "kyoteBreakdown": "国100 数100 外100(L25) 情報30 地歴・公民100(1科目) 理200(2科目)",
    "kyoteNote": "合計630点（共テ:2次≒1:1）",
    "nijiBreakdown": "国200・数200・英200",
    "nijiNote": "2次で国語・数学とも必須",
    "results": [
      {
        "year": 2026,
        "min": 891.56,
        "avg": 937.04
      },
      {
        "year": 2025,
        "min": 850.9,
        "avg": 899.6
      }
    ],
    "suitedFor": [
      "英・数・国の2次3教科型が得意な人",
      "共テ理科2科目も得点源にできる人",
      "文理融合の学びに関心がある人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "合格最低点・平均点は人間科学科全体（A・Bパターン合算）の値",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）（募集人員115はA・B共通）",
      "Aパターン：歴公から2科目（200点）＋理科1科目（100点）／Bパターン：歴公1科目（100点）＋理科2科目（200点）",
      "理科を2科目受験した場合はBパターンで判定（ベネッセ掲載の要項記載）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=010",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/ningenkagaku/",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-chinese",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 中国語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "中国語専攻",
    "quota": 33,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 72,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 416.88,
        "avg": 440.56
      },
      {
        "year": 2025,
        "min": 423,
        "avg": 455.5
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "中国語圏の言語・文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-korean",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 朝鮮語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "朝鮮語専攻",
    "quota": 16,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 72,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 365.33,
        "avg": 397.02
      },
      {
        "year": 2025,
        "min": 420.8,
        "avg": 445.3
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "朝鮮語圏の言語・文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-mongolian",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 モンゴル語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "モンゴル語専攻",
    "quota": 16,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 57.5,
    "kyoteRate": 70,
    "bairitsu": 2.9,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 367.12,
        "avg": 406.21
      },
      {
        "year": 2025,
        "min": 286,
        "avg": 360
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "モンゴル語圏の言語・文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-indonesian",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 インドネシア語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "インドネシア語専攻",
    "quota": 16,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 72,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 377.27,
        "avg": 410.46
      },
      {
        "year": 2025,
        "min": 403.1,
        "avg": 441.8
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "インドネシア語圏の言語・文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-filipino",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 フィリピン語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "フィリピン語専攻",
    "quota": 16,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 57.5,
    "kyoteRate": 70,
    "bairitsu": 2.9,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 381.68,
        "avg": 428.68
      },
      {
        "year": 2025,
        "min": 376.2,
        "avg": 405.7
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "フィリピン語圏の言語・文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-thai",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 タイ語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "タイ語専攻",
    "quota": 16,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 72,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 392.61,
        "avg": 430.32
      },
      {
        "year": 2025,
        "min": 389.3,
        "avg": 429.6
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "タイ語圏の言語・文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-vietnamese",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 ベトナム語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "ベトナム語専攻",
    "quota": 16,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 72,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 364.62,
        "avg": 404.19
      },
      {
        "year": 2025,
        "min": 383.5,
        "avg": 418.2
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "ベトナム語圏の言語・文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-burmese",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 ビルマ語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "ビルマ語専攻",
    "quota": 16,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 57.5,
    "kyoteRate": 70,
    "bairitsu": 3.3,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 433.17,
        "avg": 467.24
      },
      {
        "year": 2025,
        "min": 349.4,
        "avg": 379.6
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "ビルマ語圏の言語・文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-hindi",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 ヒンディー語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "ヒンディー語専攻",
    "quota": 16,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 57.5,
    "kyoteRate": 70,
    "bairitsu": 2.2,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 379.33,
        "avg": 413.41
      },
      {
        "year": 2025,
        "min": 360.8,
        "avg": 425.4
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "ヒンディー語圏の言語・文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-urdu",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 ウルドゥー語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "ウルドゥー語専攻",
    "quota": 16,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 57.5,
    "kyoteRate": 70,
    "bairitsu": 2.9,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 430.15,
        "avg": 462.42
      },
      {
        "year": 2025,
        "min": 352.8,
        "avg": 392.1
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "ウルドゥー語圏の言語・文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-arabic",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 アラビア語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "アラビア語専攻",
    "quota": 21,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 72,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 406.4,
        "avg": 454.83
      },
      {
        "year": 2025,
        "min": 362.3,
        "avg": 415.6
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "アラビア語圏の言語・文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-persian",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 ペルシア語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "ペルシア語専攻",
    "quota": 16,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 57.5,
    "kyoteRate": 70,
    "bairitsu": 3.6,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 405.9,
        "avg": 460.27
      },
      {
        "year": 2025,
        "min": 338.5,
        "avg": 383.3
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "ペルシア語圏の言語・文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-turkish",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 トルコ語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "トルコ語専攻",
    "quota": 16,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 72,
    "bairitsu": 1.9,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 383.53,
        "avg": 424.71
      },
      {
        "year": 2025,
        "min": 403.3,
        "avg": 433.5
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "トルコ語圏の言語・文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-swahili",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 スワヒリ語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "スワヒリ語専攻",
    "quota": 16,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 57.5,
    "kyoteRate": 70,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 397.08,
        "avg": 445.56
      },
      {
        "year": 2025,
        "min": 361.2,
        "avg": 386.5
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "スワヒリ語圏の言語・文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-russian",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 ロシア語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "ロシア語専攻",
    "quota": 21,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 72,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 395.7,
        "avg": 432.51
      },
      {
        "year": 2025,
        "min": 389.4,
        "avg": 422.2
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "ロシア語圏の言語・文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-hungarian",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 ハンガリー語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "ハンガリー語専攻",
    "quota": 16,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 72,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 399.95,
        "avg": 445.54
      },
      {
        "year": 2025,
        "min": 401.8,
        "avg": 422.6
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "ハンガリー語圏の言語・文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-danish",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 デンマーク語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "デンマーク語専攻",
    "quota": 16,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 72,
    "bairitsu": 2.2,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 429.41,
        "avg": 466.06
      },
      {
        "year": 2025,
        "min": 418.3,
        "avg": 445.9
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "デンマーク語圏の言語・文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-swedish",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 スウェーデン語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "スウェーデン語専攻",
    "quota": 16,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 72,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 433.18,
        "avg": 465.68
      },
      {
        "year": 2025,
        "min": 431.9,
        "avg": 468.5
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "スウェーデン語圏の言語・文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-german",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 ドイツ語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "ドイツ語専攻",
    "quota": 27,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 62.5,
    "kyoteRate": 75,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 453.12,
        "avg": 486.01
      },
      {
        "year": 2025,
        "min": 419.8,
        "avg": 454.5
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "ドイツ語圏の言語・文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-english",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 英語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "英語専攻",
    "quota": 54,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 62.5,
    "kyoteRate": 76,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 378.65,
        "avg": 421.32
      },
      {
        "year": 2025,
        "min": 440.1,
        "avg": 476.1
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "英語圏の言語・文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-french",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 フランス語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "フランス語専攻",
    "quota": 21,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 62.5,
    "kyoteRate": 75,
    "bairitsu": 2.3,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 437.26,
        "avg": 483.06
      },
      {
        "year": 2025,
        "min": 428.7,
        "avg": 456.3
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "フランス語圏の言語・文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-italian",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 イタリア語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "イタリア語専攻",
    "quota": 16,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 62.5,
    "kyoteRate": 75,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 452.03,
        "avg": 490.49
      },
      {
        "year": 2025,
        "min": 405.8,
        "avg": 439.3
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "イタリア語圏の言語・文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-spanish",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 スペイン語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "スペイン語専攻",
    "quota": 27,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 62.5,
    "kyoteRate": 75,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 445.82,
        "avg": 481.22
      },
      {
        "year": 2025,
        "min": 415.7,
        "avg": 455
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "スペイン語圏の言語・文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-portuguese",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 ポルトガル語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "ポルトガル語専攻",
    "quota": 21,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 72,
    "bairitsu": 3.5,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 413.13,
        "avg": 452.77
      },
      {
        "year": 2025,
        "min": 402.9,
        "avg": 431.8
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "ポルトガル語圏の言語・文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-fl-japanese",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "外国語学部 外国語学科 日本語専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "日本語専攻",
    "quota": 26,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 72,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 735,
    "kyoteMax": 235,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 数50(IA・ⅡBC) 外50(R:L=3:1) 理基25(1科目) 地歴・公民50(2科目) 情報10",
    "kyoteNote": "合計235点（共テ比率32%）",
    "nijiBreakdown": "英300・国100・数or世界史100",
    "nijiNote": "2次英語の比重大（300/500）・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 403.23,
        "avg": 434.4
      },
      {
        "year": 2025,
        "min": 379.5,
        "avg": 440.4
      }
    ],
    "suitedFor": [
      "2次英語（300点）で勝負したい人",
      "共テより2次で逆転を狙う人",
      "日本語・日本文化を深く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "2段階選抜あり（Kei-Net掲載の予告倍率約2.3倍、要項で確認）",
      "共テ理科は基礎1科目（発展2科目で代替可）",
      "2次の数学・地歴（世界史）は選択"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-law-ipp",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "法学部 国際公共政策学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "国際公共政策学科",
    "quota": 72,
    "quotaNote": "Kei-Net掲載の2027年度募集人員",
    "hensachi": 65,
    "kyoteRate": 81,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 1200,
    "kyoteMax": 600,
    "nijiMax": 600,
    "kyoteBreakdown": "国120 数120 理基80 外120(R90 L30) 地歴・公民120(2科目) 情報40",
    "kyoteNote": "合計600点（共テ:2次＝1:1）",
    "nijiBreakdown": "英200・数200・国200",
    "nijiNote": "2次で国語・数学とも必須",
    "results": [
      {
        "year": 2026,
        "min": 835.13,
        "avg": 892.41
      },
      {
        "year": 2025,
        "min": 823.4,
        "avg": 879.7
      }
    ],
    "suitedFor": [
      "文系でも数学を2次で使える人",
      "共テと2次をバランスよく取れる人",
      "国際関係・政策に関心がある人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数（Kei-Net掲載152人）÷募集人員72（Kei-Net 2027年度掲載）で算出",
      "共テ理科は基礎2科目（発展2科目で代替可）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-econ",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "経済学部 経済・経営学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "経済・経営学科",
    "quota": 198,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 65,
    "kyoteRate": 82,
    "bairitsu": 3.5,
    "bairitsuYear": 2026,
    "totalMax": 600,
    "kyoteMax": 300,
    "nijiMax": 300,
    "kyoteBreakdown": "国65 数65 外65(L16.25) 情報15 地歴・公民・理から3科目 各30",
    "kyoteNote": "C配点：合計300点（A/B/C配点の詳細は脚注）",
    "nijiBreakdown": "国100・数100・英100（C配点）",
    "nijiNote": "2次で国語・数学とも必須・A/B/C 3種の配点で判定",
    "results": [
      {
        "year": 2026,
        "min": 432.7,
        "avg": 446.63
      }
    ],
    "suitedFor": [
      "共テ型・2次型どちらでも勝負できる人",
      "文系でも数学を2次で使える人",
      "英・数・国の3教科型が得意な人"
    ],
    "footnotes": [
      "合格最低点・平均点はC配点（共テ300＋2次300）での総合点（2026年度大学公表の結果一覧表）",
      "選抜方法：A配点（共テ540＋2次60）とB配点（共テ60＋2次540）それぞれ上位65位以内を先に合格とし、残りをC配点で判定",
      "2026年度 A配点：最低505.96／平均517.14、B配点：最低434.13／平均452.81（各600点満点）",
      "2025年度はベネッセに600点満点で最低512.3／平均521.9の掲載があるが配点区分不明のため不採用",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "ボーダー（Kei-Net）はC配点の行として掲載"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://search.keinet.ne.jp/1295/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=025",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://search.keinet.ne.jp/1295/general/exam_result",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-sci-math",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "理学部 数学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "数学科",
    "quota": 42,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 81,
    "bairitsu": 3.2,
    "bairitsuYear": 2026,
    "totalMax": 1010,
    "kyoteMax": 310,
    "nijiMax": 700,
    "kyoteBreakdown": "国100 数50 理50(2科目) 外50(L12.5) 情報10 地歴・公民50",
    "kyoteNote": "合計310点（国語の比重が相対的に高い）",
    "nijiBreakdown": "数250・理250(物/化/生から2科目)・英200",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": 628.87,
        "avg": 683.82
      },
      {
        "year": 2025,
        "min": 588.9,
        "avg": 648
      }
    ],
    "suitedFor": [
      "2次比率約7割で逆転を狙う人",
      "共テより2次で差をつけたい人",
      "数学の2次記述に自信がある人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "合格者は第1～3次判定のいずれかで決定（詳細は要項）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=030",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-sci-chem",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "理学部 化学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "化学科",
    "quota": 69,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 79,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 1010,
    "kyoteMax": 310,
    "nijiMax": 700,
    "kyoteBreakdown": "国100 数50 理50(2科目) 外50(L12.5) 情報10 地歴・公民50",
    "kyoteNote": "合計310点（国語の比重が相対的に高い）",
    "nijiBreakdown": "数250・理250(物/化/生から2科目)・英200",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": 618.77,
        "avg": 662.64
      },
      {
        "year": 2025,
        "min": 573.2,
        "avg": 614.9
      }
    ],
    "suitedFor": [
      "2次比率約7割で逆転を狙う人",
      "共テより2次で差をつけたい人",
      "化学を軸に理科2科目で稼げる人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "合格者は第1～3次判定のいずれかで決定（詳細は要項）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=030",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-sci-bio",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "理学部 生物科学科 生物科学コース",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "生物科学科 生物科学コース",
    "quota": 26,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 82,
    "bairitsu": 3.8,
    "bairitsuYear": 2026,
    "totalMax": 1010,
    "kyoteMax": 310,
    "nijiMax": 700,
    "kyoteBreakdown": "国100 数50 理50(2科目) 外50(L12.5) 情報10 地歴・公民50",
    "kyoteNote": "合計310点（国語の比重が相対的に高い）",
    "nijiBreakdown": "数250・理250(物/化/生から2科目)・英200",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": 637.92,
        "avg": 674.61
      },
      {
        "year": 2025,
        "min": 599.3,
        "avg": 639.4
      }
    ],
    "suitedFor": [
      "2次比率約7割で逆転を狙う人",
      "共テより2次で差をつけたい人",
      "生物を2次理科で使いたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "合格者は第1～3次判定のいずれかで決定（詳細は要項）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=030",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-sci-biosci",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "理学部 生物科学科 生命理学コース",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "生物科学科 生命理学コース",
    "quota": 22,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 77,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 1010,
    "kyoteMax": 310,
    "nijiMax": 700,
    "kyoteBreakdown": "国100 数50 理50(2科目) 外50(L12.5) 情報10 地歴・公民50",
    "kyoteNote": "合計310点（国語の比重が相対的に高い）",
    "nijiBreakdown": "数250・理250(物理・化学)・英200",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": 601.87,
        "avg": 625.67
      },
      {
        "year": 2025,
        "min": 561.4,
        "avg": 593.7
      }
    ],
    "suitedFor": [
      "2次比率約7割で逆転を狙う人",
      "共テより2次で差をつけたい人",
      "物理・化学で生命科学を学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "合格者は第1～3次判定のいずれかで決定（詳細は要項）",
      "2次理科はパスナビ掲載で物理・化学の2科目（選択可否は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=030",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-med-nurs",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "医学部 保健学科 看護学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "看護学専攻",
    "quota": 70,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 57.5,
    "kyoteRate": 71,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 1025,
    "kyoteMax": 625,
    "nijiMax": 400,
    "kyoteBreakdown": "国100 数100 理100(2科目) 外200(L50) 情報25 地歴・公民100(1科目)",
    "kyoteNote": "合計625点",
    "nijiBreakdown": "数100(数Ⅲ除く)・理100(1科目)・英200",
    "nijiNote": "2次国語なし・面接なし",
    "results": [
      {
        "year": 2026,
        "min": 638.75,
        "avg": 694.73
      },
      {
        "year": 2025,
        "min": 627.2,
        "avg": 677.5
      }
    ],
    "suitedFor": [
      "共テ比率約6割で安定して取れる人",
      "英語が得意な人（共テ・2次とも重い）",
      "看護職を目指す人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "共テ理科は発展2科目（基礎科目は選択不可）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=035",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-med-rad",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "医学部 保健学科 放射線技術科学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "放射線技術科学専攻",
    "quota": 34,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 55,
    "kyoteRate": 72,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 1195,
    "kyoteMax": 520,
    "nijiMax": 675,
    "kyoteBreakdown": "国100 数100 理100(2科目) 外100(L25) 情報20 地歴・公民100(1科目)",
    "kyoteNote": "合計520点",
    "nijiBreakdown": "数225・理225(2科目)・英225",
    "nijiNote": "2次国語なし・面接なし",
    "results": [
      {
        "year": 2026,
        "min": 614.12,
        "avg": 687.77
      },
      {
        "year": 2025,
        "min": 633.7,
        "avg": 705.3
      }
    ],
    "suitedFor": [
      "数・理・英を均等に取れる人",
      "2次比率5割強で逆転を狙う人",
      "医療×物理工学に関心がある人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "共テ理科は発展2科目（基礎科目は選択不可）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=035",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-med-lab",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "医学部 保健学科 検査技術科学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "検査技術科学専攻",
    "quota": 36,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 57.5,
    "kyoteRate": 74,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 1195,
    "kyoteMax": 520,
    "nijiMax": 675,
    "kyoteBreakdown": "国100 数100 理100(2科目) 外100(L25) 情報20 地歴・公民100(1科目)",
    "kyoteNote": "合計520点",
    "nijiBreakdown": "数225・理225(2科目)・英225",
    "nijiNote": "2次国語なし・面接なし",
    "results": [
      {
        "year": 2026,
        "min": 676.57,
        "avg": 738.68
      },
      {
        "year": 2025,
        "min": 616.5,
        "avg": 680.7
      }
    ],
    "suitedFor": [
      "数・理・英を均等に取れる人",
      "2次比率5割強で逆転を狙う人",
      "臨床検査・生命科学に関心がある人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "共テ理科は発展2科目（基礎科目は選択不可）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=035",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-eng-ans",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "工学部 応用自然科学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "応用自然科学科",
    "quota": 200,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 2.2,
    "bairitsuYear": 2026,
    "totalMax": 1025,
    "kyoteMax": 325,
    "nijiMax": 700,
    "kyoteBreakdown": "国75 数75 理50(2科目) 外50(L12.5) 情報25 地歴・公民50",
    "kyoteNote": "合計325点",
    "nijiBreakdown": "数250・理250(物理必須＋化/生)・英200",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": 613.49,
        "avg": 664.12
      },
      {
        "year": 2025,
        "min": 590.9,
        "avg": 644.5
      }
    ],
    "suitedFor": [
      "数学・物理の記述力に自信がある人",
      "2次比率約7割で逆転を狙う人",
      "化学・生物・物理の工学に関心がある人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "配点はパスナビ掲載の学部共通配点（学科別の差異は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=050",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-eng-ap",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "工学部 応用理工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "応用理工学科",
    "quota": 223,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 2.3,
    "bairitsuYear": 2026,
    "totalMax": 1025,
    "kyoteMax": 325,
    "nijiMax": 700,
    "kyoteBreakdown": "国75 数75 理50(2科目) 外50(L12.5) 情報25 地歴・公民50",
    "kyoteNote": "合計325点",
    "nijiBreakdown": "数250・理250(物理必須＋化/生)・英200",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": 611.36,
        "avg": 658.57
      },
      {
        "year": 2025,
        "min": 587,
        "avg": 641
      }
    ],
    "suitedFor": [
      "数学・物理の記述力に自信がある人",
      "2次比率約7割で逆転を狙う人",
      "機械・材料系に関心がある人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "配点はパスナビ掲載の学部共通配点（学科別の差異は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=050",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-eng-ee",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "工学部 環境・エネルギー工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "環境・エネルギー工学科",
    "quota": 67,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 77,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 1025,
    "kyoteMax": 325,
    "nijiMax": 700,
    "kyoteBreakdown": "国75 数75 理50(2科目) 外50(L12.5) 情報25 地歴・公民50",
    "kyoteNote": "合計325点",
    "nijiBreakdown": "数250・理250(物理必須＋化/生)・英200",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": 619.87,
        "avg": 663.95
      },
      {
        "year": 2025,
        "min": 590.9,
        "avg": 643.7
      }
    ],
    "suitedFor": [
      "数学・物理の記述力に自信がある人",
      "2次比率約7割で逆転を狙う人",
      "環境・エネルギー問題に関心がある人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "配点はパスナビ掲載の学部共通配点（学科別の差異は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=050",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-eng-ce",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "工学部 地球総合工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "地球総合工学科",
    "quota": 106,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 79,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 1025,
    "kyoteMax": 325,
    "nijiMax": 700,
    "kyoteBreakdown": "国75 数75 理50(2科目) 外50(L12.5) 情報25 地歴・公民50",
    "kyoteNote": "合計325点",
    "nijiBreakdown": "数250・理250(物理必須＋化/生)・英200",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": 605.49,
        "avg": 667.48
      },
      {
        "year": 2025,
        "min": 597.2,
        "avg": 652.5
      }
    ],
    "suitedFor": [
      "数学・物理の記述力に自信がある人",
      "2次比率約7割で逆転を狙う人",
      "建築・土木・船舶に関心がある人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "配点はパスナビ掲載の学部共通配点（学科別の差異は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=050",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-es-ep",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "基礎工学部 電子物理科学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "電子物理科学科",
    "quota": 90,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 79,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 1025,
    "kyoteMax": 325,
    "nijiMax": 700,
    "kyoteBreakdown": "国75 数75 理50(2科目) 外50(L12.5) 情報25 地歴・公民50",
    "kyoteNote": "合計325点",
    "nijiBreakdown": "数250・理250(物理必須＋化/生)・英200",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": 611.94,
        "avg": 658.46
      },
      {
        "year": 2025,
        "min": 593,
        "avg": 635.5
      }
    ],
    "suitedFor": [
      "数学・物理の記述力に自信がある人",
      "2次比率約7割で逆転を狙う人",
      "物理・エレクトロニクスが好きな人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "配点はパスナビ掲載の学部共通配点（学科別の差異は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=055",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-es-chem",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "基礎工学部 化学応用科学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "化学応用科学科",
    "quota": 71,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 77,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 1025,
    "kyoteMax": 325,
    "nijiMax": 700,
    "kyoteBreakdown": "国75 数75 理50(2科目) 外50(L12.5) 情報25 地歴・公民50",
    "kyoteNote": "合計325点",
    "nijiBreakdown": "数250・理250(物理必須＋化/生)・英200",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": 599.55,
        "avg": 654.51
      },
      {
        "year": 2025,
        "min": 590.6,
        "avg": 640.1
      }
    ],
    "suitedFor": [
      "数学・物理の記述力に自信がある人",
      "2次比率約7割で逆転を狙う人",
      "化学を工学的に応用したい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "配点はパスナビ掲載の学部共通配点（学科別の差異は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=055",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-es-sys",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "基礎工学部 システム科学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "システム科学科",
    "quota": 148,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 1025,
    "kyoteMax": 325,
    "nijiMax": 700,
    "kyoteBreakdown": "国75 数75 理50(2科目) 外50(L12.5) 情報25 地歴・公民50",
    "kyoteNote": "合計325点",
    "nijiBreakdown": "数250・理250(物理必須＋化/生)・英200",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": 620.97,
        "avg": 676.56
      },
      {
        "year": 2025,
        "min": 616.6,
        "avg": 659.1
      }
    ],
    "suitedFor": [
      "数学・物理の記述力に自信がある人",
      "2次比率約7割で逆転を狙う人",
      "機械・電子・生体システムに関心"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ／Kei-Net掲載の人数から算出）",
      "配点はパスナビ掲載の学部共通配点（学科別の差異は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=055",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-lit",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "文学部 人文学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "人文学科",
    "quota": 135,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 65,
    "kyoteRate": 82,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 660,
    "kyoteMax": 260,
    "nijiMax": 400,
    "kyoteBreakdown": "国50 数50 理40(基礎2) 外50(R:L=3:1) 情報10 地歴・公民60(2科目)",
    "kyoteNote": "合計260点（共テ比率39.4%）",
    "nijiBreakdown": "国150・英150・数or地歴100",
    "nijiNote": "2次国語（記述）あり・数学/地歴は選択",
    "results": [
      {
        "year": 2026,
        "min": 442.17,
        "avg": 469.21
      },
      {
        "year": 2025,
        "min": 440.2,
        "avg": 464.3
      }
    ],
    "suitedFor": [
      "国語・英語の記述で勝負したい人",
      "2次重視（約6割）で逆転を狙う人",
      "数学か地歴か得意な方を選びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "共テ理科は基礎2分野（発展2科目でも可）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0590/difficulty/",
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=005",
      "https://passnavi.obunsha.co.jp/univ/0590/border/",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-law",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "法学部 法学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "法学科",
    "quota": 153,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 65,
    "kyoteRate": 82,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 1200,
    "kyoteMax": 600,
    "nijiMax": 600,
    "kyoteBreakdown": "国120 数120 理基80 外120(R90 L30) 地歴・公民120(2科目) 情報40",
    "kyoteNote": "合計600点（共テ:2次＝1:1）",
    "nijiBreakdown": "英200・数200・国200",
    "nijiNote": "2次で国語・数学とも必須",
    "results": [
      {
        "year": 2026,
        "min": 855.93,
        "avg": 904.58
      },
      {
        "year": 2025,
        "min": 802.1,
        "avg": 851.2
      }
    ],
    "suitedFor": [
      "文系でも数学を2次で使える人",
      "共テと2次をバランスよく取れる人",
      "英・数・国の3教科型が得意な人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0590/difficulty/",
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=020",
      "https://passnavi.obunsha.co.jp/univ/0590/border/",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-sci-phys",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "理学部 物理学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "物理学科",
    "quota": 66,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 62.5,
    "kyoteRate": 79,
    "bairitsu": 3.4,
    "bairitsuYear": 2026,
    "totalMax": 1010,
    "kyoteMax": 310,
    "nijiMax": 700,
    "kyoteBreakdown": "国100 数50 理50(2科目) 外50 情報10 地歴・公民50",
    "kyoteNote": "合計310点（国語の比重が相対的に高い）",
    "nijiBreakdown": "数250・理250(物理必須＋化/生)・英200",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": 641.42,
        "avg": 680.49
      },
      {
        "year": 2025,
        "min": 590.2,
        "avg": 635.5
      }
    ],
    "suitedFor": [
      "数学・物理の記述力に自信がある人",
      "2次比率約7割で逆転を狙う人",
      "共テより2次で差をつけたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "合格者は第1～3次判定のいずれかで決定（詳細は要項）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0590/difficulty/",
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=030",
      "https://passnavi.obunsha.co.jp/univ/0590/border/",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-med",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "医学部 医学科",
    "category": "医",
    "isMedical": true,
    "quotaLabel": "医学科",
    "quota": 93,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 70,
    "kyoteRate": 87,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 2000,
    "kyoteMax": 500,
    "nijiMax": 1500,
    "kyoteBreakdown": "国100 数100 理100(2科目) 外100(L25) 情報25 地歴・公民75",
    "kyoteNote": "合計500点（共テ比率25%）",
    "nijiBreakdown": "数500・理500(2科目)・英500・面接",
    "nijiNote": "2次国語なし・面接あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 1532,
        "avg": 1630.9
      },
      {
        "year": 2025,
        "min": 1475.8,
        "avg": 1565.2
      }
    ],
    "suitedFor": [
      "2次の数・理・英で高得点を取れる人",
      "共テ比率が低い配点で勝負したい人",
      "最難関医学科を目指す最上位層"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "面接で医師・研究者としての適性に欠けると判断された場合は筆記の得点に関わらず不合格",
      "2段階選抜の対象（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0590/difficulty/",
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=035",
      "https://passnavi.obunsha.co.jp/univ/0590/border/",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-dent",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "歯学部 歯学科",
    "category": "歯",
    "isMedical": false,
    "quotaLabel": "歯学科",
    "quota": 45,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 75,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 1670,
    "kyoteMax": 470,
    "nijiMax": 1200,
    "kyoteBreakdown": "国100 数100 理100(2科目) 外100(L25) 情報20 地歴・公民50",
    "kyoteNote": "合計470点",
    "nijiBreakdown": "数300・理300(2科目)・英300・面接300",
    "nijiNote": "2次国語なし・面接に300点の配点",
    "results": [
      {
        "year": 2026,
        "min": 1016,
        "avg": 1092.72
      },
      {
        "year": 2025,
        "min": 1031.5,
        "avg": 1119.6
      }
    ],
    "suitedFor": [
      "面接で人柄・意欲を伝えられる人",
      "2次の数・理・英を均等に取れる人",
      "2次比率7割超で逆転を狙う人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "面接は300点の配点あり"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0590/difficulty/",
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=040",
      "https://passnavi.obunsha.co.jp/univ/0590/border/",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-pharm",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "薬学部 薬学科",
    "category": "薬",
    "isMedical": false,
    "quotaLabel": "薬学科",
    "quota": 65,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 62.5,
    "kyoteRate": 80,
    "bairitsu": 2.2,
    "bairitsuYear": 2026,
    "totalMax": 1125,
    "kyoteMax": 425,
    "nijiMax": 700,
    "kyoteBreakdown": "国100 数100 理100(2科目) 外50(L12.5) 情報25 地歴・公民50",
    "kyoteNote": "合計425点",
    "nijiBreakdown": "数250・理250(2科目)・英150・小論文50・面接",
    "nijiNote": "2次国語なし・小論文あり・面接あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 693.5,
        "avg": 756.58
      },
      {
        "year": 2025,
        "min": 697.15,
        "avg": 753.38
      }
    ],
    "suitedFor": [
      "数学・理科の2次記述で稼げる人",
      "英語より理数で勝負したい人",
      "小論文・面接にも対応できる人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（2026年度は大学公表の結果一覧表）",
      "2025年度の値はユーザー提供値（ベネッセ掲載値697.2/753.4と一致）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "面接の結果、薬剤師・薬学研究者になる適性に欠けると判断された場合は筆記の得点に関わらず不合格",
      "2段階選抜の対象（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0590/difficulty/",
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=045",
      "https://passnavi.obunsha.co.jp/univ/0590/border/",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-eng-ei",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "工学部 電子情報工学科",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "電子情報工学科",
    "quota": 173,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 79,
    "bairitsu": 2.2,
    "bairitsuYear": 2026,
    "totalMax": 1025,
    "kyoteMax": 325,
    "nijiMax": 700,
    "kyoteBreakdown": "国75 数75 理50(2科目) 外50(L12.5) 情報25 地歴・公民50",
    "kyoteNote": "合計325点",
    "nijiBreakdown": "数250・理250(物理必須＋化/生)・英200",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": 628.61,
        "avg": 680.46
      },
      {
        "year": 2025,
        "min": 609.7,
        "avg": 671.9
      }
    ],
    "suitedFor": [
      "数学・物理で得点できる人",
      "2次比率約7割で逆転を狙う人",
      "電気・情報系を幅広く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0590/difficulty/",
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=050",
      "https://passnavi.obunsha.co.jp/univ/0590/border/",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "osaka-es-info",
    "univ": "大阪大学",
    "univShort": "阪大",
    "faculty": "基礎工学部 情報科学科",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "情報科学科",
    "quota": 88,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 62.5,
    "kyoteRate": 80,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 1025,
    "kyoteMax": 325,
    "nijiMax": 700,
    "kyoteBreakdown": "国75 数75 理50(2科目) 外50(L12.5) 情報25 地歴・公民50",
    "kyoteNote": "合計325点",
    "nijiBreakdown": "数250・理250(物理必須＋化/生)・英200",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": 655.97,
        "avg": 705.26
      },
      {
        "year": 2025,
        "min": 645.7,
        "avg": 703
      }
    ],
    "suitedFor": [
      "数学の記述力で勝負したい人",
      "情報科学を理論から学びたい人",
      "2次比率約7割で逆転を狙う人"
    ],
    "footnotes": [
      "合格最低点・平均点は共テ＋個別の総合点（大学公表の結果一覧表）",
      "2025年度の値はベネッセ掲載の大学公表値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0590/difficulty/",
      "https://search.keinet.ne.jp/1295/general/border_rate",
      "https://passnavi.obunsha.co.jp/univ/0590/subject/?facultyID=055",
      "https://passnavi.obunsha.co.jp/univ/0590/border/",
      "https://passnavi.obunsha.co.jp/univ/0590/bairitsu/",
      "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file",
      "https://manabi.benesse.ne.jp/daigaku/school/1315/nyushi/heikin/"
    ]
  },
  {
    "id": "nagoya-lit",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "文学部 人文学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "人文学科",
    "quota": 110,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 79,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 2150,
    "kyoteMax": 950,
    "nijiMax": 1200,
    "kyoteBreakdown": "国200 数200 理100(基礎2) 外200(L50) 情報50 地歴・公民200(2科目)",
    "kyoteNote": "合計950点",
    "nijiBreakdown": "国400・英400・数200・地歴200",
    "nijiNote": "2次国語（記述）あり・4教科",
    "results": [
      {
        "year": 2026,
        "min": 1451,
        "avg": 1520.46
      },
      {
        "year": 2025,
        "min": 1491,
        "avg": 1578.74
      }
    ],
    "suitedFor": [
      "国語・英語の記述が得意な人",
      "文系でも数学を2次で使える人",
      "4教科をバランスよく勉強できる人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "個別数学は試験室で公式集を配付"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0490/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/?facultyID=005",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0490/border/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-law",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "法学部 法律・政治学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "法律・政治学科",
    "quota": 105,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 1550,
    "kyoteMax": 950,
    "nijiMax": 600,
    "kyoteBreakdown": "国200 数200 理100(基礎2) 外200(L50) 情報50 地歴・公民200(2科目)",
    "kyoteNote": "合計950点（共テ比率61%）",
    "nijiBreakdown": "数200・英200・小論文200",
    "nijiNote": "2次国語なし・小論文あり（地歴公民の学習が前提）",
    "results": [
      {
        "year": 2026,
        "min": 1068,
        "avg": 1117.99
      },
      {
        "year": 2025,
        "min": 1099,
        "avg": 1150.67
      }
    ],
    "suitedFor": [
      "共テで高得点を安定して取れる人",
      "小論文で論理的に書ける人",
      "国語より数学・英語が得意な人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "個別数学は試験室で公式集を配付"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0490/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/?facultyID=015",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0490/border/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-econ",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "経済学部",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "経済学部（学部一括）",
    "quota": 165,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 79,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "国200 数200 理100(基礎2) 外200(L50) 情報50 地歴・公民200(2科目)",
    "kyoteNote": "合計950点",
    "nijiBreakdown": "国500・数500・英500",
    "nijiNote": "2次国語（記述）あり",
    "results": [
      {
        "year": 2026,
        "min": 1615,
        "avg": 1711.34
      },
      {
        "year": 2025,
        "min": 1672,
        "avg": 1764.13
      }
    ],
    "suitedFor": [
      "国・数・英を均等に得点できる人",
      "文系数学に自信がある人",
      "2次比率約6割で逆転を狙う人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "個別数学は試験室で公式集を配付"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0490/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/?facultyID=020",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0490/border/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-info-cs",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "情報学部 コンピュータ科学科",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "コンピュータ科学科",
    "quota": 57,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 80,
    "bairitsu": 1.9,
    "bairitsuYear": 2026,
    "totalMax": 2250,
    "kyoteMax": 950,
    "nijiMax": 1300,
    "kyoteBreakdown": "国200 数200 理200(物理必須＋1) 外200(L50) 情報50 地歴・公民100",
    "kyoteNote": "合計950点",
    "nijiBreakdown": "数500・理500(物理必須＋1)・英300",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": 1521,
        "avg": 1668.31
      },
      {
        "year": 2025,
        "min": 1668,
        "avg": 1772.12
      }
    ],
    "suitedFor": [
      "数学・物理の記述で稼げる人",
      "共テ・2次とも理数中心で戦う人",
      "CSを本格的に学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "個別数学は試験室で公式集を配付"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0490/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/?facultyID=025",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0490/border/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-sci",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "理学部（学部一括）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "理学部（学科は入学後に選択）",
    "quota": 215,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 57.5,
    "kyoteRate": 78,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 2400,
    "kyoteMax": 900,
    "nijiMax": 1500,
    "kyoteBreakdown": "国300 数100 理100(2科目) 外250(R:L=3:1) 情報50 地歴・公民100",
    "kyoteNote": "合計900点（共テ国語300点）",
    "nijiBreakdown": "数600・理600(2科目)・英300",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": 1524,
        "avg": 1663.96
      },
      {
        "year": 2025,
        "min": 1615,
        "avg": 1757.75
      }
    ],
    "suitedFor": [
      "入学後に専攻を決めたい人",
      "2次の数学・理科で稼げる人",
      "共テ国語・英語も得点源の人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "個別数学は試験室で公式集を配付",
      "共テ配点（国300・数100）はパスナビ・Kei-Netの表示による"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0490/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/?facultyID=030",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0490/border/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-med",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "医学部 医学科",
    "category": "医",
    "isMedical": true,
    "quotaLabel": "医学科（一般枠）",
    "quota": 86,
    "quotaNote": "2026年度一般枠の募集人員。別に地域枠5名",
    "hensachi": 67.5,
    "kyoteRate": 86,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 2750,
    "kyoteMax": 950,
    "nijiMax": 1800,
    "kyoteBreakdown": "国200 数200 理200(2科目) 外200(L50) 情報50 地歴・公民100",
    "kyoteNote": "合計950点",
    "nijiBreakdown": "数600・理600(2科目)・英600・面接・志願理由書",
    "nijiNote": "2次国語なし・面接あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 2058,
        "avg": 2232.81
      },
      {
        "year": 2025,
        "min": 2160,
        "avg": 2309.83
      }
    ],
    "suitedFor": [
      "2次の数・理・英で高得点を取れる人",
      "共テでも9割近く取れる人",
      "面接・志願理由書に対応できる人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "個別数学は試験室で公式集を配付",
      "2段階選抜あり（Kei-Net表示 650/950、詳細は要項）",
      "合格者成績は一般枠・地域枠の全合格者に基づく"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0490/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/?facultyID=035",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0490/border/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-eng-eei",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "工学部 電気電子情報工学科",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "電気電子情報工学科",
    "quota": 116,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 1935,
    "kyoteMax": 635,
    "nijiMax": 1300,
    "kyoteBreakdown": "国200 数100 理100(物・化) 外100(L25) 情報35 地歴・公民100",
    "kyoteNote": "合計635点",
    "nijiBreakdown": "数500・理500(物理・化学)・英300",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": 1266,
        "avg": 1351.72
      },
      {
        "year": 2025,
        "min": 1368,
        "avg": 1451.96
      }
    ],
    "suitedFor": [
      "数学・物理・化学で勝負したい人",
      "2次比率約67%で逆転を狙う人",
      "電気・情報系を幅広く学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "個別数学は試験室で公式集を配付",
      "募集人員の各10%を限度に共テのみ・個別のみの高得点者選抜あり（第1志望学科に限る）",
      "合格最低点は高得点者選抜を除く合格者の最低点"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0490/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/?facultyID=040",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0490/border/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-eng-chem",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "工学部 化学生命工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "化学生命工学科",
    "quota": 85,
    "quotaNote": "2027年度募集人員（選抜要項）。2026年度と同数",
    "hensachi": 60,
    "kyoteRate": 76,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 1935,
    "kyoteMax": 635,
    "nijiMax": 1300,
    "kyoteBreakdown": "国200 数100 理100(物・化) 外100(R75・L25) 情報35 地歴・公民100",
    "kyoteNote": "合計635点",
    "nijiBreakdown": "数500・理500(物理・化学)・英300",
    "nijiNote": "2次国語なし・理科は物理・化学指定",
    "results": [
      {
        "year": 2026,
        "min": 1197,
        "avg": 1291.05
      },
      {
        "year": 2025,
        "min": 1287,
        "avg": 1384.93
      }
    ],
    "suitedFor": [
      "化学・物理の記述で稼げる人",
      "化学・生命系の工学に興味がある人",
      "2次比率約67%で逆転を狙う人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別、2026・2025年度の得点状況）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "募集人員・配点は2027年度（令和9年度）選抜要項による",
      "個別数学は試験室で公式集を配付",
      "募集人員の各10%を限度に、第1志望学科に限り共テ重視・個別のみの高得点者選抜あり",
      "合格最低点は高得点者選抜を除く合格者の最低点",
      "2025年度の学科別値は大学PDFの行順から対応付け（要確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1250/general/border_rate",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/r9_senbatsuyoko.pdf",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-eng-phys",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "工学部 物理工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "物理工学科",
    "quota": 73,
    "quotaNote": "2027年度募集人員（選抜要項）。2026年度と同数",
    "hensachi": 60,
    "kyoteRate": 77,
    "bairitsu": 2.3,
    "bairitsuYear": 2026,
    "totalMax": 1935,
    "kyoteMax": 635,
    "nijiMax": 1300,
    "kyoteBreakdown": "国200 数100 理100(物・化) 外100(R75・L25) 情報35 地歴・公民100",
    "kyoteNote": "合計635点",
    "nijiBreakdown": "数500・理500(物理・化学)・英300",
    "nijiNote": "2次国語なし・理科は物理・化学指定",
    "results": [
      {
        "year": 2026,
        "min": 1191,
        "avg": 1263.19
      },
      {
        "year": 2025,
        "min": 1306,
        "avg": 1377.63
      }
    ],
    "suitedFor": [
      "物理の理解を深めたい人",
      "数学・物理の記述が得意な人",
      "2次比率約67%で逆転を狙う人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別、2026・2025年度の得点状況）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "募集人員・配点は2027年度（令和9年度）選抜要項による",
      "個別数学は試験室で公式集を配付",
      "募集人員の各10%を限度に、第1志望学科に限り共テ重視・個別のみの高得点者選抜あり",
      "合格最低点は高得点者選抜を除く合格者の最低点",
      "2025年度の学科別値は大学PDFの行順から対応付け（要確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1250/general/border_rate",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/r9_senbatsuyoko.pdf",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-eng-mat",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "工学部 マテリアル工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "マテリアル工学科",
    "quota": 95,
    "quotaNote": "2027年度募集人員（選抜要項）。2026年度と同数",
    "hensachi": 60,
    "kyoteRate": 75,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 1935,
    "kyoteMax": 635,
    "nijiMax": 1300,
    "kyoteBreakdown": "国200 数100 理100(物・化) 外100(R75・L25) 情報35 地歴・公民100",
    "kyoteNote": "合計635点",
    "nijiBreakdown": "数500・理500(物理・化学)・英300",
    "nijiNote": "2次国語なし・理科は物理・化学指定",
    "results": [
      {
        "year": 2026,
        "min": 1190,
        "avg": 1264.88
      },
      {
        "year": 2025,
        "min": 1324,
        "avg": 1394.68
      }
    ],
    "suitedFor": [
      "材料・物質科学に興味がある人",
      "物理・化学をバランスよく解ける人",
      "共テより2次で勝負したい人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別、2026・2025年度の得点状況）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "募集人員・配点は2027年度（令和9年度）選抜要項による",
      "個別数学は試験室で公式集を配付",
      "募集人員の各10%を限度に、第1志望学科に限り共テ重視・個別のみの高得点者選抜あり",
      "合格最低点は高得点者選抜を除く合格者の最低点",
      "2025年度の学科別値は大学PDFの行順から対応付け（要確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1250/general/border_rate",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/r9_senbatsuyoko.pdf",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-eng-mech",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "工学部 機械・航空宇宙工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "機械・航空宇宙工学科",
    "quota": 145,
    "quotaNote": "2027年度募集人員（選抜要項）。2026年度と同数",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 1935,
    "kyoteMax": 635,
    "nijiMax": 1300,
    "kyoteBreakdown": "国200 数100 理100(物・化) 外100(R75・L25) 情報35 地歴・公民100",
    "kyoteNote": "合計635点",
    "nijiBreakdown": "数500・理500(物理・化学)・英300",
    "nijiNote": "2次国語なし・理科は物理・化学指定",
    "results": [
      {
        "year": 2026,
        "min": 1239,
        "avg": 1342.78
      },
      {
        "year": 2025,
        "min": 1374,
        "avg": 1471.78
      }
    ],
    "suitedFor": [
      "機械・航空宇宙を学びたい人",
      "数学・物理の記述で稼げる人",
      "共テ8割前後を安定して取れる人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別、2026・2025年度の得点状況）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "募集人員・配点は2027年度（令和9年度）選抜要項による",
      "個別数学は試験室で公式集を配付",
      "募集人員の各10%を限度に、第1志望学科に限り共テ重視・個別のみの高得点者選抜あり",
      "合格最低点は高得点者選抜を除く合格者の最低点",
      "2025年度の学科別値は大学PDFの行順から対応付け（要確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1250/general/border_rate",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/r9_senbatsuyoko.pdf",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-eng-energy",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "工学部 エネルギー理工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "エネルギー理工学科",
    "quota": 34,
    "quotaNote": "2027年度募集人員（選抜要項）。2026年度と同数",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 1935,
    "kyoteMax": 635,
    "nijiMax": 1300,
    "kyoteBreakdown": "国200 数100 理100(物・化) 外100(R75・L25) 情報35 地歴・公民100",
    "kyoteNote": "合計635点",
    "nijiBreakdown": "数500・理500(物理・化学)・英300",
    "nijiNote": "2次国語なし・理科は物理・化学指定",
    "results": [
      {
        "year": 2026,
        "min": 1200,
        "avg": 1242.51
      },
      {
        "year": 2025,
        "min": 1314,
        "avg": 1396.08
      }
    ],
    "suitedFor": [
      "原子力・エネルギーに関心がある人",
      "物理・化学で得点できる人",
      "少人数学科で学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別、2026・2025年度の得点状況）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "募集人員・配点は2027年度（令和9年度）選抜要項による",
      "個別数学は試験室で公式集を配付",
      "募集人員の各10%を限度に、第1志望学科に限り共テ重視・個別のみの高得点者選抜あり",
      "合格最低点は高得点者選抜を除く合格者の最低点",
      "2025年度の学科別値は大学PDFの行順から対応付け（要確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1250/general/border_rate",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/r9_senbatsuyoko.pdf",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-eng-civil",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "工学部 環境土木・建築学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "環境土木・建築学科",
    "quota": 72,
    "quotaNote": "2027年度募集人員（選抜要項）。2026年度と同数",
    "hensachi": 60,
    "kyoteRate": 76,
    "bairitsu": 2.2,
    "bairitsuYear": 2026,
    "totalMax": 1935,
    "kyoteMax": 635,
    "nijiMax": 1300,
    "kyoteBreakdown": "国200 数100 理100(物・化) 外100(R75・L25) 情報35 地歴・公民100",
    "kyoteNote": "合計635点",
    "nijiBreakdown": "数500・理500(物理・化学)・英300",
    "nijiNote": "2次国語なし・理科は物理・化学指定",
    "results": [
      {
        "year": 2026,
        "min": 1192,
        "avg": 1291.91
      },
      {
        "year": 2025,
        "min": 1306,
        "avg": 1405.12
      }
    ],
    "suitedFor": [
      "建築・都市・土木に興味がある人",
      "数学・物理・化学で勝負したい人",
      "2次比率約67%で逆転を狙う人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別、2026・2025年度の得点状況）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "募集人員・配点は2027年度（令和9年度）選抜要項による",
      "個別数学は試験室で公式集を配付",
      "募集人員の各10%を限度に、第1志望学科に限り共テ重視・個別のみの高得点者選抜あり",
      "合格最低点は高得点者選抜を除く合格者の最低点",
      "2025年度の学科別値は大学PDFの行順から対応付け（要確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1250/general/border_rate",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/r9_senbatsuyoko.pdf",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-edu",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "教育学部 人間発達科学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "人間発達科学科",
    "quota": 55,
    "quotaNote": "2027年度募集人員（選抜要項）。2026年度と同数",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 2750,
    "kyoteMax": 950,
    "nijiMax": 1800,
    "kyoteBreakdown": "国200 数200 外200(R150・L50) 情報50 地歴・公民＋理科で計300（地公100〜200・理100〜200）",
    "kyoteNote": "合計950点",
    "nijiBreakdown": "国600・数600・英600",
    "nijiNote": "2次国語あり（国・数・英の3教科均等配点）",
    "results": [
      {
        "year": 2026,
        "min": 1797,
        "avg": 1907.79
      },
      {
        "year": 2025,
        "min": 1882,
        "avg": 1991.05
      }
    ],
    "suitedFor": [
      "国・数・英をバランスよく解ける人",
      "2次比率約65%で逆転を狙う人",
      "文理どちらの科目選択でも受けたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別、2026・2025年度の得点状況）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "募集人員・配点は2027年度（令和9年度）選抜要項による",
      "共テの地歴・公民と理科は、組合せにより100または200点（Kei-Net備考: 理2・地公2から3）",
      "2025年度値は大学PDFの行順から対応付け（要確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1250/general/border_rate",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/r9_senbatsuyoko.pdf",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-agr-env",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "農学部 生物環境科学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "生物環境科学科",
    "quota": 27,
    "quotaNote": "2027年度募集人員（選抜要項）。2026年度と同数",
    "hensachi": 57.5,
    "kyoteRate": 76,
    "bairitsu": 1.9,
    "bairitsuYear": 2026,
    "totalMax": 2500,
    "kyoteMax": 950,
    "nijiMax": 1550,
    "kyoteBreakdown": "国200 数200 理200(2科目) 外200(R150・L50) 情報50 地歴・公民100",
    "kyoteNote": "合計950点",
    "nijiBreakdown": "数400・理600(2科目)・英400・国150(現代文)",
    "nijiNote": "2次国語あり（現代文150点）",
    "results": [
      {
        "year": 2026,
        "min": 1576,
        "avg": 1621.07
      },
      {
        "year": 2025,
        "min": 1610,
        "avg": 1711.79
      }
    ],
    "suitedFor": [
      "環境・生態に関心がある人",
      "理科2科目の記述で稼げる人",
      "国語(現代文)も対応できる人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別、2026・2025年度の得点状況）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "募集人員・配点は2027年度（令和9年度）選抜要項による",
      "募集人員の20%を限度に、第1志望学科に限り個別学力検査の成績のみで選抜する高得点者選抜あり",
      "合格最低点は高得点者選抜を除く合格者の最低点",
      "2025年度の学科別値は大学PDFの行順から推定した対応のため要確認"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1250/general/border_rate",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/r9_senbatsuyoko.pdf",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-agr-bio",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "農学部 資源生物科学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "資源生物科学科",
    "quota": 43,
    "quotaNote": "2027年度募集人員（選抜要項）。2026年度と同数",
    "hensachi": 57.5,
    "kyoteRate": 77,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 2500,
    "kyoteMax": 950,
    "nijiMax": 1550,
    "kyoteBreakdown": "国200 数200 理200(2科目) 外200(R150・L50) 情報50 地歴・公民100",
    "kyoteNote": "合計950点",
    "nijiBreakdown": "数400・理600(2科目)・英400・国150(現代文)",
    "nijiNote": "2次国語あり（現代文150点）",
    "results": [
      {
        "year": 2026,
        "min": 1607,
        "avg": 1692.38
      },
      {
        "year": 2025,
        "min": 1602,
        "avg": 1703.22
      }
    ],
    "suitedFor": [
      "動植物・食料生産に興味がある人",
      "理科600点で勝負したい人",
      "国語(現代文)も対応できる人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別、2026・2025年度の得点状況）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "募集人員・配点は2027年度（令和9年度）選抜要項による",
      "募集人員の20%を限度に、第1志望学科に限り個別学力検査の成績のみで選抜する高得点者選抜あり",
      "合格最低点は高得点者選抜を除く合格者の最低点",
      "2025年度の学科別値は大学PDFの行順から推定した対応のため要確認"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1250/general/border_rate",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/r9_senbatsuyoko.pdf",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-agr-appl",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "農学部 応用生命科学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "応用生命科学科",
    "quota": 66,
    "quotaNote": "2027年度募集人員（選抜要項）。2026年度と同数",
    "hensachi": 57.5,
    "kyoteRate": 77,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 2500,
    "kyoteMax": 950,
    "nijiMax": 1550,
    "kyoteBreakdown": "国200 数200 理200(2科目) 外200(R150・L50) 情報50 地歴・公民100",
    "kyoteNote": "合計950点",
    "nijiBreakdown": "数400・理600(2科目)・英400・国150(現代文)",
    "nijiNote": "2次国語あり（現代文150点）",
    "results": [
      {
        "year": 2026,
        "min": 1592,
        "avg": 1700.35
      },
      {
        "year": 2025,
        "min": 1642,
        "avg": 1728.22
      }
    ],
    "suitedFor": [
      "生命科学・化学に興味がある人",
      "理科2科目の記述が得意な人",
      "国語(現代文)も対応できる人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別、2026・2025年度の得点状況）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "募集人員・配点は2027年度（令和9年度）選抜要項による",
      "募集人員の20%を限度に、第1志望学科に限り個別学力検査の成績のみで選抜する高得点者選抜あり",
      "合格最低点は高得点者選抜を除く合格者の最低点",
      "2025年度の学科別値は大学PDFの行順から推定した対応のため要確認"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1250/general/border_rate",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/r9_senbatsuyoko.pdf",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-hs-nurs",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "医学部 保健学科 看護学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "保健学科 看護学専攻",
    "quota": 45,
    "quotaNote": "2027年度募集人員（選抜要項）。2026年度と同数",
    "hensachi": 52.5,
    "kyoteRate": 65,
    "bairitsu": 2.2,
    "bairitsuYear": 2026,
    "totalMax": 2600,
    "kyoteMax": 950,
    "nijiMax": 1650,
    "kyoteBreakdown": "国200 数200 理200(物・化・生から2) 外200(R150・L50) 情報50 地歴・公民100",
    "kyoteNote": "合計950点",
    "nijiBreakdown": "数500・理500(物・化・生から2)・英500・国150(現代文)",
    "nijiNote": "2次国語あり（現代文150点）・面接なし",
    "results": [
      {
        "year": 2026,
        "min": 1317,
        "avg": 1439.83
      },
      {
        "year": 2025,
        "min": 1423,
        "avg": 1544.17
      }
    ],
    "suitedFor": [
      "看護職を目指す人",
      "数・理・英をバランスよく解ける人",
      "国語(現代文)にも対応できる人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別、2026・2025年度の得点状況）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "募集人員・配点は2027年度（令和9年度）選抜要項による"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1250/general/border_rate",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/r9_senbatsuyoko.pdf",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-hs-rad",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "医学部 保健学科 放射線技術科学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "保健学科 放射線技術科学専攻",
    "quota": 30,
    "quotaNote": "2027年度募集人員（選抜要項）。2026年度と同数",
    "hensachi": 55,
    "kyoteRate": 71,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 2600,
    "kyoteMax": 950,
    "nijiMax": 1650,
    "kyoteBreakdown": "国200 数200 理200(物・化・生から2) 外200(R150・L50) 情報50 地歴・公民100",
    "kyoteNote": "合計950点",
    "nijiBreakdown": "数500・理500(物・化・生から2)・英500・国150(現代文)",
    "nijiNote": "2次国語あり（現代文150点）・面接なし",
    "results": [
      {
        "year": 2026,
        "min": 1418,
        "avg": 1530
      },
      {
        "year": 2025,
        "min": 1631,
        "avg": 1751.26
      }
    ],
    "suitedFor": [
      "診療放射線技師を目指す人",
      "物理・数学で得点できる人",
      "国語(現代文)にも対応できる人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別、2026・2025年度の得点状況）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "募集人員・配点は2027年度（令和9年度）選抜要項による"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1250/general/border_rate",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/r9_senbatsuyoko.pdf",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-hs-lab",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "医学部 保健学科 検査技術科学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "保健学科 検査技術科学専攻",
    "quota": 25,
    "quotaNote": "2027年度募集人員（選抜要項）。2026年度と同数",
    "hensachi": 55,
    "kyoteRate": 70,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 2600,
    "kyoteMax": 950,
    "nijiMax": 1650,
    "kyoteBreakdown": "国200 数200 理200(物・化・生から2) 外200(R150・L50) 情報50 地歴・公民100",
    "kyoteNote": "合計950点",
    "nijiBreakdown": "数500・理500(物・化・生から2)・英500・国150(現代文)",
    "nijiNote": "2次国語あり（現代文150点）・面接なし",
    "results": [
      {
        "year": 2026,
        "min": 1373,
        "avg": 1517.77
      },
      {
        "year": 2025,
        "min": 1555,
        "avg": 1663.23
      }
    ],
    "suitedFor": [
      "臨床検査技師を目指す人",
      "化学・生物で得点できる人",
      "国語(現代文)にも対応できる人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別、2026・2025年度の得点状況）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "募集人員・配点は2027年度（令和9年度）選抜要項による"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1250/general/border_rate",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/r9_senbatsuyoko.pdf",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-hs-pt",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "医学部 保健学科 理学療法学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "保健学科 理学療法学専攻",
    "quota": 13,
    "quotaNote": "2027年度募集人員（選抜要項）。2026年度と同数",
    "hensachi": 55,
    "kyoteRate": 70,
    "bairitsu": 1.5,
    "bairitsuYear": 2026,
    "totalMax": 2600,
    "kyoteMax": 950,
    "nijiMax": 1650,
    "kyoteBreakdown": "国200 数200 理200(物・化・生から2) 外200(R150・L50) 情報50 地歴・公民100",
    "kyoteNote": "合計950点",
    "nijiBreakdown": "数500・理500(物・化・生から2)・英500・国150(現代文)",
    "nijiNote": "2次国語あり（現代文150点）・面接なし",
    "results": [
      {
        "year": 2026,
        "min": 1264,
        "avg": 1470.92
      },
      {
        "year": 2025,
        "min": 1569,
        "avg": 1735.27
      }
    ],
    "suitedFor": [
      "理学療法士を目指す人",
      "数・理・英をバランスよく解ける人",
      "少人数で学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別、2026・2025年度の得点状況）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "募集人員・配点は2027年度（令和9年度）選抜要項による"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1250/general/border_rate",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/r9_senbatsuyoko.pdf",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-hs-ot",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "医学部 保健学科 作業療法学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "保健学科 作業療法学専攻",
    "quota": 13,
    "quotaNote": "2027年度募集人員（選抜要項）。2026年度と同数",
    "hensachi": 50,
    "kyoteRate": 65,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 2600,
    "kyoteMax": 950,
    "nijiMax": 1650,
    "kyoteBreakdown": "国200 数200 理200(物・化・生から2) 外200(R150・L50) 情報50 地歴・公民100",
    "kyoteNote": "合計950点",
    "nijiBreakdown": "数500・理500(物・化・生から2)・英500・国150(現代文)",
    "nijiNote": "2次国語あり（現代文150点）・面接なし",
    "results": [
      {
        "year": 2026,
        "min": 1282,
        "avg": 1409.93
      },
      {
        "year": 2025,
        "min": 1348,
        "avg": 1513.76
      }
    ],
    "suitedFor": [
      "作業療法士を目指す人",
      "数・理・英をバランスよく解ける人",
      "少人数で学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別、2026・2025年度の得点状況）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "募集人員・配点は2027年度（令和9年度）選抜要項による"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1250/general/border_rate",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/r9_senbatsuyoko.pdf",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-med-chiiki",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "医学部 医学科（地域枠）",
    "category": "医",
    "isMedical": true,
    "quotaLabel": "医学科（地域枠）",
    "quota": 5,
    "quotaNote": "2027年度要項では0名（入学定員の延長申請が認められた場合5名）。2026年度は5名",
    "hensachi": 67.5,
    "kyoteRate": 86,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 2750,
    "kyoteMax": 950,
    "nijiMax": 1800,
    "kyoteBreakdown": "国200 数200 理200(2科目) 外200(L50) 情報50 地歴・公民100",
    "kyoteNote": "合計950点",
    "nijiBreakdown": "数600・理600(2科目)・英600・面接・志願理由書",
    "nijiNote": "2次国語なし・面接あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 2058,
        "avg": 2232.81
      },
      {
        "year": 2025,
        "min": 2160,
        "avg": 2309.83
      }
    ],
    "suitedFor": [
      "地域医療に従事する意思がある人",
      "2次の数・理・英で高得点を取れる人",
      "面接・志願理由書に対応できる人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別、2026・2025年度の得点状況）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "募集人員・配点は2027年度（令和9年度）選抜要項による",
      "合格者成績は一般枠・地域枠の全合格者に基づく（地域枠単独の値は非公表）",
      "2段階選抜: 共テ950点中650点以上",
      "個別数学は試験室で公式集を配付",
      "地域枠の出願要件等は要項で確認"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1250/general/border_rate",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/r9_senbatsuyoko.pdf",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-info-nat",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "情報学部 自然情報学科",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "自然情報学科",
    "quota": 34,
    "quotaNote": "2027年度募集人員（選抜要項）。2026年度と同数",
    "hensachi": 60,
    "kyoteRate": 79,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 2050,
    "kyoteMax": 950,
    "nijiMax": 1100,
    "kyoteBreakdown": "国200 数200 理200(2科目) 外200(R150・L50) 情報50 地歴・公民100",
    "kyoteNote": "合計950点",
    "nijiBreakdown": "数400・理300(1科目)・英400",
    "nijiNote": "2次国語なし・理科は1科目",
    "results": [
      {
        "year": 2026,
        "min": 1360,
        "avg": 1471.03
      },
      {
        "year": 2025,
        "min": 1484,
        "avg": 1578.67
      }
    ],
    "suitedFor": [
      "数理・データの理論に興味がある人",
      "数学・英語の記述で稼げる人",
      "理科は1科目に絞りたい人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別、2026・2025年度の得点状況）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "募集人員・配点は2027年度（令和9年度）選抜要項による",
      "2025年度値は大学PDFの行順から対応付け（要確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1250/general/border_rate",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/r9_senbatsuyoko.pdf",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "nagoya-info-hs",
    "univ": "名古屋大学",
    "univShort": "名大",
    "faculty": "情報学部 人間・社会情報学科",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "人間・社会情報学科",
    "quota": 30,
    "quotaNote": "2027年度募集人員（選抜要項）。2026年度と同数",
    "hensachi": 62.5,
    "kyoteRate": 78,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 2050,
    "kyoteMax": 950,
    "nijiMax": 1100,
    "kyoteBreakdown": "国200 数200 理100(基礎2科目) 外200(R150・L50) 情報50 地歴・公民200(2科目)",
    "kyoteNote": "合計950点",
    "nijiBreakdown": "英700・数学または地歴400(選択)",
    "nijiNote": "2次国語なし・英語700点の英語重視・数学(数Ⅲなし)か地歴を選択",
    "results": [
      {
        "year": 2026,
        "min": 1403,
        "avg": 1503.26
      },
      {
        "year": 2025,
        "min": 1495,
        "avg": 1568.27
      }
    ],
    "suitedFor": [
      "英語が最大の得点源の人",
      "数学か地歴の得意な方で勝負したい人",
      "情報と社会・人間の関係に興味がある人"
    ],
    "footnotes": [
      "合格最低点・平均点は大学公表の総合点（共テ＋個別、2026・2025年度の得点状況）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "募集人員・配点は2027年度（令和9年度）選抜要項による",
      "2025年度値は大学PDFの行順から対応付け（要確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1250/general/border_rate",
      "https://search.keinet.ne.jp/1250/general/exam_subject",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/r9_senbatsuyoko.pdf",
      "https://passnavi.obunsha.co.jp/univ/0490/subject/",
      "https://passnavi.obunsha.co.jp/univ/0490/bairitsu/",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
      "https://www.nagoya-u.ac.jp/admissions/exam/upload/R7.tokuten.pdf"
    ]
  },
  {
    "id": "tohoku-edu",
    "univ": "東北大学",
    "univShort": "東北大",
    "faculty": "教育学部 教育科学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "教育科学科",
    "quota": 49,
    "quotaNote": "2027年度募集人員（Kei-Net）",
    "hensachi": 60,
    "kyoteRate": 76,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 2700,
    "kyoteMax": 950,
    "nijiMax": 1750,
    "kyoteBreakdown": "国200 数200 理100(基礎2または専門1) 外200(R150・L50) 情報50 地歴・公民200(2科目)",
    "kyoteNote": "合計950点",
    "nijiBreakdown": "国650・数450(数Ⅲなし)・英650",
    "nijiNote": "2次国語あり（国・英重視）",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1711.03
      }
    ],
    "suitedFor": [
      "国語・英語の記述が得意な人",
      "数学(数Ⅲなし)も対応できる人",
      "教育・人間の学びに関心がある人"
    ],
    "footnotes": [
      "東北大学は合格最低点を公表しておらず、合格者平均点のみ（Kei-Net掲載の2026年度値）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）",
      "第1段階選抜: 約4倍",
      "配点は東北大学2026年度一般選抜要項で確認（Kei-Net・パスナビ掲載の2027年度配点と同一）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf",
      "https://passnavi.obunsha.co.jp/univ/0100/subject/"
    ]
  },
  {
    "id": "tohoku-econ-ri",
    "univ": "東北大学",
    "univShort": "東北大",
    "faculty": "経済学部（理系）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "経済学部 理系入試",
    "quota": 12,
    "quotaNote": "2027年度募集人員（Kei-Net）。2026年度要項では10",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 1.9,
    "bairitsuYear": 2026,
    "totalMax": 2900,
    "kyoteMax": 1100,
    "nijiMax": 1800,
    "kyoteBreakdown": "国300 数200 理200(2科目) 外200(R150・L50) 情報50 地歴・公民150(1科目)",
    "kyoteNote": "合計1100点",
    "nijiBreakdown": "数600(数Ⅲ含む)・理600(2科目)・英600",
    "nijiNote": "2次国語なし・理系科目で経済学部を受験",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1884
      }
    ],
    "suitedFor": [
      "数学・理科で経済学部を目指す人",
      "共テ国語300点で稼げる人",
      "数理的に経済を学びたい人"
    ],
    "footnotes": [
      "東北大学は合格最低点を公表しておらず、合格者平均点のみ（Kei-Net掲載の2026年度値）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）",
      "配点は東北大学2026年度一般選抜要項で確認（Kei-Net・パスナビ掲載の2027年度配点と同一）",
      "Kei-Netの2027年度表示では第1段階選抜約5.8倍（2026年度要項では約4倍）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf",
      "https://passnavi.obunsha.co.jp/univ/0100/subject/?facultyID=020"
    ]
  },
  {
    "id": "tohoku-sci-math",
    "univ": "東北大学",
    "univShort": "東北大",
    "faculty": "理学部 数学系",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "系別募集（数学系）",
    "quota": 26,
    "quotaNote": "2027年度募集人員（Kei-Net）。2026年度要項では27",
    "hensachi": 60,
    "kyoteRate": 80,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 2350,
    "kyoteMax": 750,
    "nijiMax": 1600,
    "kyoteBreakdown": "国150 数150 理150(2科目) 外150(R:L=3:1) 情報50 地歴・公民100(1科目)",
    "kyoteNote": "合計750点",
    "nijiBreakdown": "数600・理600(2科目)・英400",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1608.74
      }
    ],
    "suitedFor": [
      "数学の記述で圧倒的に稼げる人",
      "純粋数学を深く学びたい人",
      "2次比率約68%で逆転を狙う人"
    ],
    "footnotes": [
      "東北大学は合格最低点を公表しておらず、合格者平均点のみ（Kei-Net掲載の2026年度値）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）",
      "合格者平均点は学部全体（系・学科別ではない）の値",
      "第1段階選抜: 約4倍",
      "配点は東北大学2026年度一般選抜要項で確認（Kei-Net・パスナビ掲載の2027年度配点と同一）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf",
      "https://passnavi.obunsha.co.jp/univ/0100/subject/?facultyID=025"
    ]
  },
  {
    "id": "tohoku-sci-chem",
    "univ": "東北大学",
    "univShort": "東北大",
    "faculty": "理学部 化学系",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "系別募集（化学系）",
    "quota": 36,
    "quotaNote": "2027年度募集人員（Kei-Net）。2026年度要項では40",
    "hensachi": 60,
    "kyoteRate": 80,
    "bairitsu": 1.6,
    "bairitsuYear": 2026,
    "totalMax": 2350,
    "kyoteMax": 750,
    "nijiMax": 1600,
    "kyoteBreakdown": "国150 数150 理150(2科目) 外150(R:L=3:1) 情報50 地歴・公民100(1科目)",
    "kyoteNote": "合計750点",
    "nijiBreakdown": "数600・理600(2科目)・英400",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1608.74
      }
    ],
    "suitedFor": [
      "化学を専門に学びたい人",
      "数学・理科の記述で稼げる人",
      "2次比率約68%で逆転を狙う人"
    ],
    "footnotes": [
      "東北大学は合格最低点を公表しておらず、合格者平均点のみ（Kei-Net掲載の2026年度値）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）",
      "合格者平均点は学部全体（系・学科別ではない）の値",
      "第1段階選抜: 約4倍",
      "配点は東北大学2026年度一般選抜要項で確認（Kei-Net・パスナビ掲載の2027年度配点と同一）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf",
      "https://passnavi.obunsha.co.jp/univ/0100/subject/?facultyID=025"
    ]
  },
  {
    "id": "tohoku-sci-earth",
    "univ": "東北大学",
    "univShort": "東北大",
    "faculty": "理学部 地球科学系",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "系別募集（地球科学系）",
    "quota": 23,
    "quotaNote": "2027年度募集人員（Kei-Net）。2026年度要項では29",
    "hensachi": 60,
    "kyoteRate": 83,
    "bairitsu": 1.9,
    "bairitsuYear": 2026,
    "totalMax": 2350,
    "kyoteMax": 750,
    "nijiMax": 1600,
    "kyoteBreakdown": "国150 数150 理150(2科目) 外150(R:L=3:1) 情報50 地歴・公民100(1科目)",
    "kyoteNote": "合計750点",
    "nijiBreakdown": "数600・理600(2科目)・英400",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1608.74
      }
    ],
    "suitedFor": [
      "地球・宇宙・地理に関心がある人",
      "理科2科目の記述が得意な人",
      "共テでも8割超を取れる人"
    ],
    "footnotes": [
      "東北大学は合格最低点を公表しておらず、合格者平均点のみ（Kei-Net掲載の2026年度値）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）",
      "合格者平均点は学部全体（系・学科別ではない）の値",
      "第1段階選抜: 約4倍",
      "配点は東北大学2026年度一般選抜要項で確認（Kei-Net・パスナビ掲載の2027年度配点と同一）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf",
      "https://passnavi.obunsha.co.jp/univ/0100/subject/?facultyID=025"
    ]
  },
  {
    "id": "tohoku-sci-bio",
    "univ": "東北大学",
    "univShort": "東北大",
    "faculty": "理学部 生物系",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "系別募集（生物系）",
    "quota": 26,
    "quotaNote": "2027年度募集人員（Kei-Net）",
    "hensachi": 60,
    "kyoteRate": 83,
    "bairitsu": 2.9,
    "bairitsuYear": 2026,
    "totalMax": 2350,
    "kyoteMax": 750,
    "nijiMax": 1600,
    "kyoteBreakdown": "国150 数150 理150(2科目) 外150(R:L=3:1) 情報50 地歴・公民100(1科目)",
    "kyoteNote": "合計750点",
    "nijiBreakdown": "数600・理600(2科目)・英400",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1608.74
      }
    ],
    "suitedFor": [
      "生物学を専門に学びたい人",
      "理科2科目の記述が得意な人",
      "共テでも8割超を取れる人"
    ],
    "footnotes": [
      "東北大学は合格最低点を公表しておらず、合格者平均点のみ（Kei-Net掲載の2026年度値）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）",
      "合格者平均点は学部全体（系・学科別ではない）の値",
      "第1段階選抜: 約4倍",
      "配点は東北大学2026年度一般選抜要項で確認（Kei-Net・パスナビ掲載の2027年度配点と同一）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf",
      "https://passnavi.obunsha.co.jp/univ/0100/subject/?facultyID=025"
    ]
  },
  {
    "id": "tohoku-eng-mech",
    "univ": "東北大学",
    "univShort": "東北大",
    "faculty": "工学部 機械知能・航空工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科別募集",
    "quota": 161,
    "quotaNote": "2027年度募集人員（Kei-Net）。2026年度要項では173",
    "hensachi": 60,
    "kyoteRate": 80,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 2950,
    "kyoteMax": 950,
    "nijiMax": 2000,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(2科目) 英200(R150・L50) 情報50",
    "kyoteNote": "合計950点",
    "nijiBreakdown": "数750・理750(物理・化学必須)・英500",
    "nijiNote": "理科は物理・化学指定",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1958.49
      }
    ],
    "suitedFor": [
      "機械・航空・ロボットを学びたい人",
      "物理・化学がそろって得意な人",
      "数学の記述で差をつけたい人"
    ],
    "footnotes": [
      "東北大学は合格最低点を公表しておらず、合格者平均点のみ（Kei-Net掲載の2026年度値）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）",
      "合格者平均点は学部全体（系・学科別ではない）の値",
      "第1段階選抜: 約3倍（工学部）",
      "配点は東北大学2026年度一般選抜要項で確認（Kei-Net・パスナビ掲載の2027年度配点と同一）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf",
      "https://passnavi.obunsha.co.jp/univ/0100/subject/?facultyID=045"
    ]
  },
  {
    "id": "tohoku-eng-chembio",
    "univ": "東北大学",
    "univShort": "東北大",
    "faculty": "工学部 化学・バイオ工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科別募集",
    "quota": 67,
    "quotaNote": "2027年度募集人員（Kei-Net）。2026年度要項では79",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 2950,
    "kyoteMax": 950,
    "nijiMax": 2000,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(2科目) 英200(R150・L50) 情報50",
    "kyoteNote": "合計950点",
    "nijiBreakdown": "数750・理750(物理・化学必須)・英500",
    "nijiNote": "理科は物理・化学指定",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1958.49
      }
    ],
    "suitedFor": [
      "化学・バイオ工学に興味がある人",
      "物理・化学がそろって得意な人",
      "数学の記述で差をつけたい人"
    ],
    "footnotes": [
      "東北大学は合格最低点を公表しておらず、合格者平均点のみ（Kei-Net掲載の2026年度値）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）",
      "合格者平均点は学部全体（系・学科別ではない）の値",
      "第1段階選抜: 約3倍（工学部）",
      "配点は東北大学2026年度一般選抜要項で確認（Kei-Net・パスナビ掲載の2027年度配点と同一）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf",
      "https://passnavi.obunsha.co.jp/univ/0100/subject/?facultyID=045"
    ]
  },
  {
    "id": "tohoku-eng-mat",
    "univ": "東北大学",
    "univShort": "東北大",
    "faculty": "工学部 材料科学総合学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科別募集",
    "quota": 67,
    "quotaNote": "2027年度募集人員（Kei-Net）。2026年度要項では79",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 2950,
    "kyoteMax": 950,
    "nijiMax": 2000,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(2科目) 英200(R150・L50) 情報50",
    "kyoteNote": "合計950点",
    "nijiBreakdown": "数750・理750(物理・化学必須)・英500",
    "nijiNote": "理科は物理・化学指定",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1958.49
      }
    ],
    "suitedFor": [
      "材料・金属・半導体に興味がある人",
      "物理・化学がそろって得意な人",
      "2次比率約68%で逆転を狙う人"
    ],
    "footnotes": [
      "東北大学は合格最低点を公表しておらず、合格者平均点のみ（Kei-Net掲載の2026年度値）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）",
      "合格者平均点は学部全体（系・学科別ではない）の値",
      "第1段階選抜: 約3倍（工学部）",
      "配点は東北大学2026年度一般選抜要項で確認（Kei-Net・パスナビ掲載の2027年度配点と同一）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf",
      "https://passnavi.obunsha.co.jp/univ/0100/subject/?facultyID=045"
    ]
  },
  {
    "id": "tohoku-eng-arch",
    "univ": "東北大学",
    "univShort": "東北大",
    "faculty": "工学部 建築・社会環境工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科別募集",
    "quota": 68,
    "quotaNote": "2027年度募集人員（Kei-Net）。2026年度要項では80",
    "hensachi": 60,
    "kyoteRate": 79,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 2950,
    "kyoteMax": 950,
    "nijiMax": 2000,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(2科目) 英200(R150・L50) 情報50",
    "kyoteNote": "合計950点",
    "nijiBreakdown": "数750・理750(物理・化学必須)・英500",
    "nijiNote": "理科は物理・化学指定",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1958.49
      }
    ],
    "suitedFor": [
      "建築・都市・防災に興味がある人",
      "物理・化学がそろって得意な人",
      "数学の記述で差をつけたい人"
    ],
    "footnotes": [
      "東北大学は合格最低点を公表しておらず、合格者平均点のみ（Kei-Net掲載の2026年度値）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）",
      "合格者平均点は学部全体（系・学科別ではない）の値",
      "第1段階選抜: 約3倍（工学部）",
      "配点は東北大学2026年度一般選抜要項で確認（Kei-Net・パスナビ掲載の2027年度配点と同一）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf",
      "https://passnavi.obunsha.co.jp/univ/0100/subject/?facultyID=045"
    ]
  },
  {
    "id": "tohoku-agr",
    "univ": "東北大学",
    "univShort": "東北大",
    "faculty": "農学部",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "農学部（学部一括）",
    "quota": 92,
    "quotaNote": "2027年度募集人員（Kei-Net）。2026年度要項では105",
    "hensachi": 60,
    "kyoteRate": 77,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 3050,
    "kyoteMax": 950,
    "nijiMax": 2100,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(2科目) 英200(R150・L50) 情報50",
    "kyoteNote": "合計950点",
    "nijiBreakdown": "数700・理700(2科目)・英700",
    "nijiNote": "2次国語なし・数理英が均等配点",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1984.91
      }
    ],
    "suitedFor": [
      "数・理・英を均等に得点できる人",
      "生物・食料・環境に関心がある人",
      "2次比率約69%で逆転を狙う人"
    ],
    "footnotes": [
      "東北大学は合格最低点を公表しておらず、合格者平均点のみ（Kei-Net掲載の2026年度値）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）",
      "第1段階選抜: 約4倍",
      "配点は東北大学2026年度一般選抜要項で確認（Kei-Net・パスナビ掲載の2027年度配点と同一）",
      "学科は入学後に選択（学部一括募集）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf",
      "https://passnavi.obunsha.co.jp/univ/0100/subject/"
    ]
  },
  {
    "id": "tohoku-hs-nurs",
    "univ": "東北大学",
    "univShort": "東北大",
    "faculty": "医学部 保健学科 看護学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "保健学科 看護学専攻",
    "quota": 38,
    "quotaNote": "2027年度募集人員（Kei-Net）。2026年度要項では48",
    "hensachi": 52.5,
    "kyoteRate": 65,
    "bairitsu": 1.6,
    "bairitsuYear": 2026,
    "totalMax": 2700,
    "kyoteMax": 1050,
    "nijiMax": 1650,
    "kyoteBreakdown": "国200 数200 理200(物・化・生から2) 外200(R150・L50) 情報50 地歴・公民200(1科目)",
    "kyoteNote": "合計1050点",
    "nijiBreakdown": "数450(数Ⅲなし)・理450(2科目)・英450・面接300",
    "nijiNote": "2次国語なし・面接あり（300点）",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1531.15
      }
    ],
    "suitedFor": [
      "看護職を目指す人",
      "数・理・英をバランスよく解ける人",
      "面接で意欲を伝えられる人"
    ],
    "footnotes": [
      "東北大学は合格最低点を公表しておらず、合格者平均点のみ（Kei-Net掲載の2026年度値）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）",
      "第1段階選抜: 約3倍",
      "配点は東北大学2026年度一般選抜要項で確認（Kei-Net・パスナビ掲載の2027年度配点と同一）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf",
      "https://passnavi.obunsha.co.jp/univ/0100/subject/?facultyID=030"
    ]
  },
  {
    "id": "tohoku-hs-rad",
    "univ": "東北大学",
    "univShort": "東北大",
    "faculty": "医学部 保健学科 放射線技術科学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "保健学科 放射線技術科学専攻",
    "quota": 17,
    "quotaNote": "2027年度募集人員（Kei-Net）。2026年度要項では23",
    "hensachi": 55,
    "kyoteRate": 73,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 2700,
    "kyoteMax": 1050,
    "nijiMax": 1650,
    "kyoteBreakdown": "国200 数200 理200(物・化・生から2) 外200(R150・L50) 情報50 地歴・公民200(1科目)",
    "kyoteNote": "合計1050点",
    "nijiBreakdown": "数450(数Ⅲ含む)・理450(2科目)・英450・面接300",
    "nijiNote": "2次国語なし・面接あり（300点）",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1677.33
      }
    ],
    "suitedFor": [
      "診療放射線技師を目指す人",
      "物理・数学で得点できる人",
      "面接で意欲を伝えられる人"
    ],
    "footnotes": [
      "東北大学は合格最低点を公表しておらず、合格者平均点のみ（Kei-Net掲載の2026年度値）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）",
      "第1段階選抜: 約3倍",
      "配点は東北大学2026年度一般選抜要項で確認（Kei-Net・パスナビ掲載の2027年度配点と同一）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf",
      "https://passnavi.obunsha.co.jp/univ/0100/subject/?facultyID=030"
    ]
  },
  {
    "id": "tohoku-hs-lab",
    "univ": "東北大学",
    "univShort": "東北大",
    "faculty": "医学部 保健学科 検査技術科学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "保健学科 検査技術科学専攻",
    "quota": 19,
    "quotaNote": "2027年度募集人員（Kei-Net）。2026年度要項では23",
    "hensachi": 55,
    "kyoteRate": 73,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 2700,
    "kyoteMax": 1050,
    "nijiMax": 1650,
    "kyoteBreakdown": "国200 数200 理200(物・化・生から2) 外200(R150・L50) 情報50 地歴・公民200(1科目)",
    "kyoteNote": "合計1050点",
    "nijiBreakdown": "数450(数Ⅲ含む)・理450(2科目)・英450・面接300",
    "nijiNote": "2次国語なし・面接あり（300点）",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1653.68
      }
    ],
    "suitedFor": [
      "臨床検査技師を目指す人",
      "化学・生物で得点できる人",
      "面接で意欲を伝えられる人"
    ],
    "footnotes": [
      "東北大学は合格最低点を公表しておらず、合格者平均点のみ（Kei-Net掲載の2026年度値）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）",
      "第1段階選抜: 約3倍",
      "配点は東北大学2026年度一般選抜要項で確認（Kei-Net・パスナビ掲載の2027年度配点と同一）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf",
      "https://passnavi.obunsha.co.jp/univ/0100/subject/?facultyID=030"
    ]
  },
  {
    "id": "tohoku-let",
    "univ": "東北大学",
    "univShort": "東北大",
    "faculty": "文学部 人文社会学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学部一括（人文社会学科）",
    "quota": 139,
    "quotaNote": "2027年度募集人員（Kei-Net）。2026年度要項では147",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 2.3,
    "bairitsuYear": 2026,
    "totalMax": 2000,
    "kyoteMax": 700,
    "nijiMax": 1300,
    "kyoteBreakdown": "国100 地歴公民250(2科目) 数100(IA・ⅡBC) 理100 英100(R75・L25換算) 情報50",
    "kyoteNote": "英語はR150+L50を換算",
    "nijiBreakdown": "英500・数300・国500",
    "nijiNote": "国語記述あり。数学は文系範囲",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1308.62
      }
    ],
    "suitedFor": [
      "2次の英語・国語で勝負したい人",
      "地歴公民2科目が得意な人",
      "共テより記述力に自信がある人"
    ],
    "footnotes": [
      "第1段階選抜: 約3.5倍",
      "配点は東北大学2026年度一般選抜要項で確認（Kei-Net掲載の2027年度配点と同一）",
      "東北大学は合格最低点を公表しておらず、合格者平均点のみ（Kei-Net掲載の2026年度値）",
      "倍率は受験者÷合格者（Kei-Net）",
      "定員はKei-Net掲載の2027年度募集人員"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf"
    ]
  },
  {
    "id": "tohoku-law",
    "univ": "東北大学",
    "univShort": "東北大",
    "faculty": "法学部 法学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学部一括",
    "quota": 112,
    "quotaNote": "2027年度募集人員（Kei-Net）",
    "hensachi": 60,
    "kyoteRate": 77,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 2900,
    "kyoteMax": 950,
    "nijiMax": 1950,
    "kyoteBreakdown": "国200 地歴公民200(2科目) 数200(IA・ⅡBC) 理100 英200(R150・L50) 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "英650・数650・国650",
    "nijiNote": "3教科均等配点。国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1871.08
      }
    ],
    "suitedFor": [
      "英数国をバランスよく書ける人",
      "2次比率の高い試験で逆転したい人",
      "数学も得点源にできる文系"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "配点は東北大学2026年度一般選抜要項で確認（Kei-Net掲載の2027年度配点と同一）",
      "東北大学は合格最低点を公表しておらず、合格者平均点のみ（Kei-Net掲載の2026年度値）",
      "倍率は受験者÷合格者（Kei-Net）",
      "定員はKei-Net掲載の2027年度募集人員"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf"
    ]
  },
  {
    "id": "tohoku-econ",
    "univ": "東北大学",
    "univShort": "東北大",
    "faculty": "経済学部（文系）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "文系入試",
    "quota": 145,
    "quotaNote": "2027年度募集人員（Kei-Net）。理系入試は別枠",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 2.2,
    "bairitsuYear": 2026,
    "totalMax": 2900,
    "kyoteMax": 1100,
    "nijiMax": 1800,
    "kyoteBreakdown": "国150 地歴公民450(2科目) 数150(IA・ⅡBC) 理150 英150(R:L=3:1) 情報50",
    "kyoteNote": "地歴公民の比重が大きい",
    "nijiBreakdown": "英600・数600・国600",
    "nijiNote": "国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1908.01
      }
    ],
    "suitedFor": [
      "共テ地歴公民で高得点を狙える人",
      "英数国3教科を均等に仕上げた人",
      "数学を避けずに戦える文系"
    ],
    "footnotes": [
      "第1段階選抜: 約3.5倍",
      "配点は東北大学2026年度一般選抜要項で確認（Kei-Net掲載の2027年度配点と同一）",
      "東北大学は合格最低点を公表しておらず、合格者平均点のみ（Kei-Net掲載の2026年度値）",
      "倍率は受験者÷合格者（Kei-Net）",
      "定員はKei-Net掲載の2027年度募集人員"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf"
    ]
  },
  {
    "id": "tohoku-sci-phys",
    "univ": "東北大学",
    "univShort": "東北大",
    "faculty": "理学部 物理系",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "系別募集（物理系）",
    "quota": 74,
    "quotaNote": "2027年度募集人員（Kei-Net）",
    "hensachi": 62.5,
    "kyoteRate": 80,
    "bairitsu": 3.5,
    "bairitsuYear": 2026,
    "totalMax": 2350,
    "kyoteMax": 750,
    "nijiMax": 1600,
    "kyoteBreakdown": "国150 地歴公民100(1科目) 数150(IA・ⅡBC) 理150(2科目) 英150(R:L=3:1) 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数600・理600(物化生地から2)・英400",
    "nijiNote": "数学・理科の比重が大きい",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1608.74
      }
    ],
    "suitedFor": [
      "数学・理科の記述で稼げる人",
      "英語より理数で勝負したい人",
      "物理を深く学びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "合格者平均点は理学部全体（系別ではない）の値",
      "配点は東北大学2026年度一般選抜要項で確認（Kei-Net掲載の2027年度配点と同一）",
      "東北大学は合格最低点を公表しておらず、合格者平均点のみ（Kei-Net掲載の2026年度値）",
      "倍率は受験者÷合格者（Kei-Net）",
      "定員はKei-Net掲載の2027年度募集人員"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf"
    ]
  },
  {
    "id": "tohoku-eng-eip",
    "univ": "東北大学",
    "univShort": "東北大",
    "faculty": "工学部 電気情報物理工学科",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "学科別募集",
    "quota": 158,
    "quotaNote": "2027年度募集人員（Kei-Net）。2026年度要項では184",
    "hensachi": 60,
    "kyoteRate": 80,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 2950,
    "kyoteMax": 950,
    "nijiMax": 2000,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(2科目) 英200(R150・L50) 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数750・理750(物理・化学必須)・英500",
    "nijiNote": "理科は物理・化学指定",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1958.49
      }
    ],
    "suitedFor": [
      "物理・化学がそろって得意な人",
      "数学の記述で差をつけたい人",
      "電気・情報を幅広く学びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 約3倍（工学部）",
      "合格者平均点は工学部全体（学科別ではない）の値",
      "配点は東北大学2026年度一般選抜要項で確認（Kei-Net掲載の2027年度配点と同一）",
      "東北大学は合格最低点を公表しておらず、合格者平均点のみ（Kei-Net掲載の2026年度値）",
      "倍率は受験者÷合格者（Kei-Net）",
      "定員はKei-Net掲載の2027年度募集人員"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf"
    ]
  },
  {
    "id": "tohoku-med",
    "univ": "東北大学",
    "univShort": "東北大",
    "faculty": "医学部 医学科",
    "category": "医",
    "isMedical": true,
    "quotaLabel": "一般枠",
    "quota": 78,
    "quotaNote": "2027年度募集人員（Kei-Net）。2026年度は臨時増3名を含む78",
    "hensachi": 67.5,
    "kyoteRate": 85,
    "bairitsu": 3.1,
    "bairitsuYear": 2026,
    "totalMax": 2750,
    "kyoteMax": 550,
    "nijiMax": 2200,
    "kyoteBreakdown": "国100 地歴公民100(1科目) 数100(IA・ⅡBC) 理100(2科目) 英100(R75・L25換算) 情報50",
    "kyoteNote": "共テの比重が小さい（圧縮）",
    "nijiBreakdown": "数600・理600(2科目)・英600・面接400",
    "nijiNote": "面接は小作文を含む（小作文・出願書類は面接の参考資料）",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 2163.66
      }
    ],
    "suitedFor": [
      "2次の記述力で逆転したい人",
      "面接（小作文あり）に備えられる人",
      "共テの失点を2次で取り返せる人"
    ],
    "footnotes": [
      "第1段階選抜: 約3.5倍",
      "面接400点（小作文を含む）",
      "配点は東北大学2026年度一般選抜要項で確認（Kei-Net掲載の2027年度配点と同一）",
      "東北大学は合格最低点を公表しておらず、合格者平均点のみ（Kei-Net掲載の2026年度値）",
      "倍率は受験者÷合格者（Kei-Net）",
      "定員はKei-Net掲載の2027年度募集人員"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf"
    ]
  },
  {
    "id": "tohoku-dent",
    "univ": "東北大学",
    "univShort": "東北大",
    "faculty": "歯学部 歯学科",
    "category": "歯",
    "isMedical": false,
    "quotaLabel": "学部一括",
    "quota": 37,
    "quotaNote": "2027年度募集人員（Kei-Net）",
    "hensachi": 57.5,
    "kyoteRate": 73,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 2750,
    "kyoteMax": 950,
    "nijiMax": 1800,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(2科目) 英200(R150・L50) 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数500・理500(2科目)・英500・面接300",
    "nijiNote": "面接あり",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 1741.3
      }
    ],
    "suitedFor": [
      "英数理を均等に仕上げた人",
      "面接で意欲を伝えられる人",
      "共テと2次の両方で安定する人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "面接300点",
      "配点は東北大学2026年度一般選抜要項で確認（Kei-Net掲載の2027年度配点と同一）",
      "東北大学は合格最低点を公表しておらず、合格者平均点のみ（Kei-Net掲載の2026年度値）",
      "倍率は受験者÷合格者（Kei-Net）",
      "定員はKei-Net掲載の2027年度募集人員"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf"
    ]
  },
  {
    "id": "tohoku-pharm",
    "univ": "東北大学",
    "univShort": "東北大",
    "faculty": "薬学部",
    "category": "薬",
    "isMedical": false,
    "quotaLabel": "学部一括（創薬科学・薬学）",
    "quota": 50,
    "quotaNote": "2027年度募集人員（Kei-Net）。2026年度要項では52",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 3300,
    "kyoteMax": 950,
    "nijiMax": 2350,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(2科目) 英200(R150・L50) 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数850・理850(物理・化学必須)・英650",
    "nijiNote": "理科は物理・化学指定。2次比率が高い",
    "results": [
      {
        "year": 2026,
        "min": null,
        "avg": 2108.34
      }
    ],
    "suitedFor": [
      "物理・化学の両方が得意な人",
      "数学で大きく稼げる人",
      "2次重視で逆転を狙う人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "配点は東北大学2026年度一般選抜要項で確認（Kei-Net掲載の2027年度配点と同一）",
      "東北大学は合格最低点を公表しておらず、合格者平均点のみ（Kei-Net掲載の2026年度値）",
      "倍率は受験者÷合格者（Kei-Net）",
      "定員はKei-Net掲載の2027年度募集人員"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1050/general/border_rate",
      "https://search.keinet.ne.jp/1050/general/exam_subject",
      "https://search.keinet.ne.jp/1050/general/exam_result",
      "https://www.tnc.tohoku.ac.jp/images/yoko/2026_ippan.pdf"
    ]
  },
  {
    "id": "kyushu-edu",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "教育学部",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学部一括",
    "quota": 36,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 60,
    "kyoteRate": 76,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 1075,
    "kyoteMax": 475,
    "nijiMax": 600,
    "kyoteBreakdown": "国100 地歴公民100(2科目) 数100(IA・ⅡBC) 理50(基礎2or発展2) 英100(R50・L50) 情報25",
    "kyoteNote": "共テは文系型（地歴公民2科目）",
    "nijiBreakdown": "国200・数200・英200",
    "nijiNote": "国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 704,
        "avg": 747.76
      },
      {
        "year": 2025,
        "min": 681.5,
        "avg": 733.79
      }
    ],
    "suitedFor": [
      "英数国を均等に書ける人",
      "共テ文系科目が安定する人",
      "教育学を幅広く学びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=010"
    ]
  },
  {
    "id": "kyushu-kyoso",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "共創学部 共創学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学部一括",
    "quota": 65,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 60,
    "kyoteRate": 75,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 1525,
    "kyoteMax": 525,
    "nijiMax": 1000,
    "kyoteBreakdown": "国100 数100(IA・ⅡBC) 英100(R50・L50) 地歴公民・理 計200 情報25",
    "kyoteNote": "地歴公民・理の科目選択（計200点）は要項で確認",
    "nijiBreakdown": "英400・数300・小論文300",
    "nijiNote": "英語配点が大きい。小論文あり。志望理由書（点数なし）",
    "results": [
      {
        "year": 2026,
        "min": 1018.7,
        "avg": 1081.42
      },
      {
        "year": 2025,
        "min": 1001.3,
        "avg": 1080.07
      }
    ],
    "suitedFor": [
      "英語で大きく稼げる人",
      "小論文で論理を示せる人",
      "文理融合の学びをしたい人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍（共テで実施）",
      "英語外部試験はみなし得点に換算する扱いあり（詳細は要項で確認）",
      "文理融合型の学部（本アプリでは文系に分類）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/"
    ]
  },
  {
    "id": "kyushu-econ-eng",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "経済学部 経済工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科別",
    "quota": 66,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 60,
    "kyoteRate": 72,
    "bairitsu": 3.1,
    "bairitsuYear": 2026,
    "totalMax": 1225,
    "kyoteMax": 475,
    "nijiMax": 750,
    "kyoteBreakdown": "国100 地歴公民50(1科目) 数100(IA・ⅡBC) 理100(物化生地から2) 英100(R50・L50) 情報25",
    "kyoteNote": "共テは理系型（理科発展2科目）",
    "nijiBreakdown": "数300(Ⅲ含む)・英300・国150(近代以降)",
    "nijiNote": "数学・英語の比重大。国語記述あり（近代以降の文章）。理科は共テのみ",
    "results": [
      {
        "year": 2026,
        "min": 661,
        "avg": 720.68
      },
      {
        "year": 2025,
        "min": 759,
        "avg": 826.87
      }
    ],
    "suitedFor": [
      "数学を最大の得点源にできる人",
      "英語も高配点で稼げる人",
      "経済を数理的に学びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "経済学部だが共テは理系型のため本アプリでは理系に分類",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=020"
    ]
  },
  {
    "id": "kyushu-sci-phys",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "理学部 物理学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科別",
    "quota": 42,
    "quotaNote": "2027年度（Kei-Net）（うち国際理学コース2名）",
    "hensachi": 57.5,
    "kyoteRate": 73,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 1175,
    "kyoteMax": 475,
    "nijiMax": 700,
    "kyoteBreakdown": "国100 地歴公民50(1科目) 数100(IA・ⅡBC) 理100(物化生地から2) 英100(R50・L50) 情報25",
    "kyoteNote": "理科は発展2科目（基礎不可）",
    "nijiBreakdown": "数250(Ⅲ含む)・理250(物化生地から2)・英200",
    "nijiNote": "2次は数学・理科の比重大",
    "results": [
      {
        "year": 2026,
        "min": 677.5,
        "avg": 740.53
      },
      {
        "year": 2025,
        "min": 833.25,
        "avg": 886.9
      }
    ],
    "suitedFor": [
      "物理を深く学びたい人",
      "数学・理科の記述で稼げる人",
      "2次比率の高い試験で逆転したい人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍（学科毎）",
      "第2志望学科まで志望可",
      "国際理学コースは前期合格者から選抜（数学科以外）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=025"
    ]
  },
  {
    "id": "kyushu-sci-chem",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "理学部 化学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科別",
    "quota": 46,
    "quotaNote": "2027年度（Kei-Net）（うち国際理学コース2名）",
    "hensachi": 57.5,
    "kyoteRate": 74,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 1175,
    "kyoteMax": 475,
    "nijiMax": 700,
    "kyoteBreakdown": "国100 地歴公民50(1科目) 数100(IA・ⅡBC) 理100(物化生地から2) 英100(R50・L50) 情報25",
    "kyoteNote": "理科は発展2科目（基礎不可）",
    "nijiBreakdown": "数250(Ⅲ含む)・理250(物化生地から2)・英200",
    "nijiNote": "2次は数学・理科の比重大",
    "results": [
      {
        "year": 2026,
        "min": 656.25,
        "avg": 714
      },
      {
        "year": 2025,
        "min": 799,
        "avg": 835.79
      }
    ],
    "suitedFor": [
      "化学を深く学びたい人",
      "数学・理科の記述で稼げる人",
      "2次比率の高い試験で逆転したい人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍（学科毎）",
      "第2志望学科まで志望可",
      "国際理学コースは前期合格者から選抜（数学科以外）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=025"
    ]
  },
  {
    "id": "kyushu-sci-earth",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "理学部 地球惑星科学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科別",
    "quota": 32,
    "quotaNote": "2027年度（Kei-Net）（うち国際理学コース2名）",
    "hensachi": 57.5,
    "kyoteRate": 74,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 1175,
    "kyoteMax": 475,
    "nijiMax": 700,
    "kyoteBreakdown": "国100 地歴公民50(1科目) 数100(IA・ⅡBC) 理100(物化生地から2) 英100(R50・L50) 情報25",
    "kyoteNote": "理科は発展2科目（基礎不可）",
    "nijiBreakdown": "数250(Ⅲ含む)・理250(物化生地から2)・英200",
    "nijiNote": "2次は数学・理科の比重大",
    "results": [
      {
        "year": 2026,
        "min": 672.25,
        "avg": 730.6
      },
      {
        "year": 2025,
        "min": 795.75,
        "avg": 852.45
      }
    ],
    "suitedFor": [
      "地球・宇宙に関心がある人",
      "数学・理科の記述で稼げる人",
      "2次比率の高い試験で逆転したい人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍（学科毎）",
      "第2志望学科まで志望可",
      "国際理学コースは前期合格者から選抜（数学科以外）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=025"
    ]
  },
  {
    "id": "kyushu-sci-math",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "理学部 数学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科別",
    "quota": 50,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 57.5,
    "kyoteRate": 72,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 1175,
    "kyoteMax": 475,
    "nijiMax": 700,
    "kyoteBreakdown": "国100 地歴公民50(1科目) 数100(IA・ⅡBC) 理100(物化生地から2) 英100(R50・L50) 情報25",
    "kyoteNote": "理科は発展2科目（基礎不可）",
    "nijiBreakdown": "数250(Ⅲ含む)・理250(物化生地から2)・英200",
    "nijiNote": "2次は数学・理科の比重大",
    "results": [
      {
        "year": 2026,
        "min": 663.25,
        "avg": 718.86
      },
      {
        "year": 2025,
        "min": 817.25,
        "avg": 869.14
      }
    ],
    "suitedFor": [
      "数学そのものを学びたい人",
      "数学・理科の記述で稼げる人",
      "2次比率の高い試験で逆転したい人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍（学科毎）",
      "第2志望学科まで志望可",
      "国際理学コースは前期合格者から選抜（数学科以外）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=025"
    ]
  },
  {
    "id": "kyushu-sci-bio",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "理学部 生物学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科別",
    "quota": 34,
    "quotaNote": "2027年度（Kei-Net）（うち国際理学コース2名）",
    "hensachi": 57.5,
    "kyoteRate": 73,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 1175,
    "kyoteMax": 475,
    "nijiMax": 700,
    "kyoteBreakdown": "国100 地歴公民50(1科目) 数100(IA・ⅡBC) 理100(物化生地から2) 英100(R50・L50) 情報25",
    "kyoteNote": "理科は発展2科目（基礎不可）",
    "nijiBreakdown": "数250(Ⅲ含む)・理250(物化生地から2)・英200",
    "nijiNote": "2次は数学・理科の比重大",
    "results": [
      {
        "year": 2026,
        "min": 661.75,
        "avg": 728.68
      },
      {
        "year": 2025,
        "min": 758.25,
        "avg": 806.56
      }
    ],
    "suitedFor": [
      "生物を深く学びたい人",
      "数学・理科の記述で稼げる人",
      "2次比率の高い試験で逆転したい人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍（学科毎）",
      "第2志望学科まで志望可",
      "国際理学コースは前期合格者から選抜（数学科以外）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=025"
    ]
  },
  {
    "id": "kyushu-eng-2",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "工学部 Ⅱ群（材料・応用化学・化学工・融合基礎工 物質材料）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科群",
    "quota": 116,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 55,
    "kyoteRate": 74,
    "bairitsu": 1.7,
    "bairitsuYear": 2026,
    "totalMax": 1220,
    "kyoteMax": 520,
    "nijiMax": 700,
    "kyoteBreakdown": "国100 地歴公民50(1科目) 数100(IA・ⅡBC) 理100(物理・化学) 英100(R50・L50) 情報70",
    "kyoteNote": "共テ情報の配点がやや大きい",
    "nijiBreakdown": "数250(Ⅲ含む)・理250(物理・化学)・英200",
    "nijiNote": "理科は物理・化学指定",
    "results": [
      {
        "year": 2026,
        "min": 719.4,
        "avg": 773.02
      },
      {
        "year": 2025,
        "min": 836.9,
        "avg": 884.04
      }
    ],
    "suitedFor": [
      "化学・材料系に進みたい人",
      "物理・化学がそろって得意な人",
      "数学・理科の記述で稼げる人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍（工学部Ⅰ～Ⅵ群）",
      "群と学科の対応は九大工学部の入試案内（2026年2月）による",
      "2026年度は最低点が前年から大きく低下（年度差に注意）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=045",
      "https://eng.kyushu-u.ac.jp/_cms_dir/uploads/2026/02/34e063edd41bee8f8b6e773d58e6bf9f.pdf"
    ]
  },
  {
    "id": "kyushu-eng-3",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "工学部 Ⅲ群（機械・航空宇宙・量子物理工・融合基礎工 機械電気）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科群",
    "quota": 162,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 57.5,
    "kyoteRate": 74,
    "bairitsu": 2.2,
    "bairitsuYear": 2026,
    "totalMax": 1220,
    "kyoteMax": 520,
    "nijiMax": 700,
    "kyoteBreakdown": "国100 地歴公民50(1科目) 数100(IA・ⅡBC) 理100(物理・化学) 英100(R50・L50) 情報70",
    "kyoteNote": "共テ情報の配点がやや大きい",
    "nijiBreakdown": "数250(Ⅲ含む)・理250(物理・化学)・英200",
    "nijiNote": "理科は物理・化学指定",
    "results": [
      {
        "year": 2026,
        "min": 744.5,
        "avg": 795.66
      },
      {
        "year": 2025,
        "min": 849.1,
        "avg": 906.76
      }
    ],
    "suitedFor": [
      "機械・航空宇宙に進みたい人",
      "物理・化学がそろって得意な人",
      "数学・理科の記述で稼げる人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍（工学部Ⅰ～Ⅵ群）",
      "群と学科の対応は九大工学部の入試案内（2026年2月）による",
      "2026年度は最低点が前年から大きく低下（年度差に注意）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=045",
      "https://eng.kyushu-u.ac.jp/_cms_dir/uploads/2026/02/34e063edd41bee8f8b6e773d58e6bf9f.pdf"
    ]
  },
  {
    "id": "kyushu-eng-4",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "工学部 Ⅳ群（船舶海洋・地球資源システム・土木工）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科群",
    "quota": 101,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 57.5,
    "kyoteRate": 74,
    "bairitsu": 1.4,
    "bairitsuYear": 2026,
    "totalMax": 1220,
    "kyoteMax": 520,
    "nijiMax": 700,
    "kyoteBreakdown": "国100 地歴公民50(1科目) 数100(IA・ⅡBC) 理100(物理・化学) 英100(R50・L50) 情報70",
    "kyoteNote": "共テ情報の配点がやや大きい",
    "nijiBreakdown": "数250(Ⅲ含む)・理250(物理・化学)・英200",
    "nijiNote": "理科は物理・化学指定",
    "results": [
      {
        "year": 2026,
        "min": 714.6,
        "avg": 743.92
      },
      {
        "year": 2025,
        "min": 831.8,
        "avg": 872.04
      }
    ],
    "suitedFor": [
      "土木・海洋・資源に関心ある人",
      "物理・化学がそろって得意な人",
      "数学・理科の記述で稼げる人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍（工学部Ⅰ～Ⅵ群）",
      "群と学科の対応は九大工学部の入試案内（2026年2月）による",
      "2026年度は最低点が前年から大きく低下（年度差に注意）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=045",
      "https://eng.kyushu-u.ac.jp/_cms_dir/uploads/2026/02/34e063edd41bee8f8b6e773d58e6bf9f.pdf"
    ]
  },
  {
    "id": "kyushu-eng-5",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "工学部 Ⅴ群（建築学科）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科群",
    "quota": 46,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 57.5,
    "kyoteRate": 76,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 1220,
    "kyoteMax": 520,
    "nijiMax": 700,
    "kyoteBreakdown": "国100 地歴公民50(1科目) 数100(IA・ⅡBC) 理100(物理・化学) 英100(R50・L50) 情報70",
    "kyoteNote": "共テ情報の配点がやや大きい",
    "nijiBreakdown": "数250(Ⅲ含む)・理250(物理・化学)・英200",
    "nijiNote": "理科は物理・化学指定",
    "results": [
      {
        "year": 2026,
        "min": 755.9,
        "avg": 799.1
      },
      {
        "year": 2025,
        "min": 839.2,
        "avg": 902.14
      }
    ],
    "suitedFor": [
      "建築を学びたい人",
      "物理・化学がそろって得意な人",
      "数学・理科の記述で稼げる人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍（工学部Ⅰ～Ⅵ群）",
      "群と学科の対応は九大工学部の入試案内（2026年2月）による",
      "2026年度は最低点が前年から大きく低下（年度差に注意）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=045",
      "https://eng.kyushu-u.ac.jp/_cms_dir/uploads/2026/02/34e063edd41bee8f8b6e773d58e6bf9f.pdf"
    ]
  },
  {
    "id": "kyushu-eng-6",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "工学部 Ⅵ群（学科群を特定しない一括）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科群",
    "quota": 124,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 1220,
    "kyoteMax": 520,
    "nijiMax": 700,
    "kyoteBreakdown": "国100 地歴公民50(1科目) 数100(IA・ⅡBC) 理100(物理・化学) 英100(R50・L50) 情報70",
    "kyoteNote": "共テ情報の配点がやや大きい",
    "nijiBreakdown": "数250(Ⅲ含む)・理250(物理・化学)・英200",
    "nijiNote": "理科は物理・化学指定",
    "results": [
      {
        "year": 2026,
        "min": 725.8,
        "avg": 779.68
      },
      {
        "year": 2025,
        "min": 828.3,
        "avg": 880.59
      }
    ],
    "suitedFor": [
      "入学後に学科を選びたい人",
      "物理・化学がそろって得意な人",
      "数学・理科の記述で稼げる人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍（工学部Ⅰ～Ⅵ群）",
      "群と学科の対応は九大工学部の入試案内（2026年2月）による",
      "2026年度は最低点が前年から大きく低下（年度差に注意）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=045",
      "https://eng.kyushu-u.ac.jp/_cms_dir/uploads/2026/02/34e063edd41bee8f8b6e773d58e6bf9f.pdf"
    ]
  },
  {
    "id": "kyushu-design-env",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "芸術工学部 芸術工学科（環境設計コース）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "コース別",
    "quota": 27,
    "quotaNote": "2027年度（九大 令和9年度選抜要項概要）",
    "hensachi": 55,
    "kyoteRate": 75,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 1300,
    "kyoteMax": 550,
    "nijiMax": 750,
    "kyoteBreakdown": "国100 地歴公民100(1科目) 数100(IA・ⅡBC) 理100(物化生地から2) 英100(R50・L50) 情報50",
    "kyoteNote": "共テ地歴公民1科目で100点",
    "nijiBreakdown": "数250(Ⅲ含む)・理250(物理必須＋化学or生物)・英250",
    "nijiNote": "英語250点と高配点。2次理科は物理必須",
    "results": [
      {
        "year": 2026,
        "min": 753.75,
        "avg": 816.41
      },
      {
        "year": 2025,
        "min": 863.5,
        "avg": 918.87
      }
    ],
    "suitedFor": [
      "建築・都市・環境デザイン志向",
      "英数理を均等に書ける人",
      "デザインを工学的に学びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=050"
    ]
  },
  {
    "id": "kyushu-design-id",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "芸術工学部 芸術工学科（インダストリアルデザインコース）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "コース別",
    "quota": 20,
    "quotaNote": "2027年度（九大 令和9年度選抜要項概要）",
    "hensachi": 57.5,
    "kyoteRate": 73,
    "bairitsu": 2.3,
    "bairitsuYear": 2026,
    "totalMax": 1300,
    "kyoteMax": 550,
    "nijiMax": 750,
    "kyoteBreakdown": "国100 地歴公民100(1科目) 数100(IA・ⅡBC) 理100(物化生地から2) 英100(R50・L50) 情報50",
    "kyoteNote": "共テ地歴公民1科目で100点",
    "nijiBreakdown": "数250(Ⅲ含む)・理250(物理必須＋化学or生物)・英250",
    "nijiNote": "英語250点と高配点。2次理科は物理必須",
    "results": [
      {
        "year": 2026,
        "min": 768.25,
        "avg": 841.94
      },
      {
        "year": 2025,
        "min": 919.25,
        "avg": 967.36
      }
    ],
    "suitedFor": [
      "プロダクトデザイン志向の人",
      "英数理を均等に書ける人",
      "デザインを工学的に学びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=050"
    ]
  },
  {
    "id": "kyushu-design-future",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "芸術工学部 芸術工学科（未来構想デザインコース）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "コース別",
    "quota": 16,
    "quotaNote": "2027年度（九大 令和9年度選抜要項概要）",
    "hensachi": 55,
    "kyoteRate": 74,
    "bairitsu": 4,
    "bairitsuYear": 2026,
    "totalMax": 1300,
    "kyoteMax": 550,
    "nijiMax": 750,
    "kyoteBreakdown": "国100 地歴公民100(1科目) 数100(IA・ⅡBC) 理100(物化生地から2) 英100(R50・L50) 情報50",
    "kyoteNote": "共テ地歴公民1科目で100点",
    "nijiBreakdown": "数250(Ⅲ含む)・理250(物化生から2)・英250",
    "nijiNote": "英語250点と高配点。2次理科は物理必須でない",
    "results": [
      {
        "year": 2026,
        "min": 782.25,
        "avg": 824.51
      },
      {
        "year": 2025,
        "min": 858.25,
        "avg": 898.74
      }
    ],
    "suitedFor": [
      "社会の仕組みをデザインしたい人",
      "英数理を均等に書ける人",
      "デザインを工学的に学びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=050"
    ]
  },
  {
    "id": "kyushu-design-media",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "芸術工学部 芸術工学科（メディアデザインコース）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "コース別",
    "quota": 22,
    "quotaNote": "2027年度（九大 令和9年度選抜要項概要）",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 1300,
    "kyoteMax": 550,
    "nijiMax": 750,
    "kyoteBreakdown": "国100 地歴公民100(1科目) 数100(IA・ⅡBC) 理100(物化生地から2) 英100(R50・L50) 情報50",
    "kyoteNote": "共テ地歴公民1科目で100点",
    "nijiBreakdown": "数250(Ⅲ含む)・理250(物理必須＋化学or生物)・英250",
    "nijiNote": "英語250点と高配点。2次理科は物理必須",
    "results": [
      {
        "year": 2026,
        "min": 769.25,
        "avg": 851.1
      },
      {
        "year": 2025,
        "min": 943,
        "avg": 1020.3
      }
    ],
    "suitedFor": [
      "映像・CG・情報表現志向の人",
      "英数理を均等に書ける人",
      "デザインを工学的に学びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=050"
    ]
  },
  {
    "id": "kyushu-design-acoustic",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "芸術工学部 芸術工学科（音響設計コース）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "コース別",
    "quota": 29,
    "quotaNote": "2027年度（九大 令和9年度選抜要項概要）",
    "hensachi": 60,
    "kyoteRate": 80,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 1300,
    "kyoteMax": 550,
    "nijiMax": 750,
    "kyoteBreakdown": "国100 地歴公民100(1科目) 数100(IA・ⅡBC) 理100(物化生地から2) 英100(R50・L50) 情報50",
    "kyoteNote": "共テ地歴公民1科目で100点",
    "nijiBreakdown": "数250(Ⅲ含む)・理250(物理必須＋化学or生物)・英250",
    "nijiNote": "英語250点と高配点。2次理科は物理必須",
    "results": [
      {
        "year": 2026,
        "min": 840.25,
        "avg": 914.86
      },
      {
        "year": 2025,
        "min": 974,
        "avg": 1030.51
      }
    ],
    "suitedFor": [
      "音響・音楽・音の科学志向の人",
      "英数理を均等に書ける人",
      "デザインを工学的に学びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=050"
    ]
  },
  {
    "id": "kyushu-design-ikkatsu",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "芸術工学部 芸術工学科（学科一括）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科一括",
    "quota": 5,
    "quotaNote": "2027年度（九大 令和9年度選抜要項概要）",
    "hensachi": 57.5,
    "kyoteRate": 74,
    "bairitsu": 1.4,
    "bairitsuYear": 2026,
    "totalMax": 1300,
    "kyoteMax": 550,
    "nijiMax": 750,
    "kyoteBreakdown": "国100 地歴公民100(1科目) 数100(IA・ⅡBC) 理100(物化生地から2) 英100(R50・L50) 情報50",
    "kyoteNote": "共テ地歴公民1科目で100点",
    "nijiBreakdown": "数250(Ⅲ含む)・理250(物理必須＋化学or生物)・英250・面接(点数なし)",
    "nijiNote": "英語250点と高配点。面接は総合判定の判断資料（配点なし）。2次理科は物理必須",
    "results": [],
    "suitedFor": [
      "入学後にコースを選びたい人",
      "英数理を均等に書ける人",
      "デザインを工学的に学びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "学科一括の合格最低点・平均点は非開示（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "none"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=050"
    ]
  },
  {
    "id": "kyushu-agr",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "農学部 生物資源環境学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学部一括",
    "quota": 170,
    "quotaNote": "2027年度（九大 令和9年度選抜要項概要）",
    "hensachi": 57.5,
    "kyoteRate": 74,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 1250,
    "kyoteMax": 500,
    "nijiMax": 750,
    "kyoteBreakdown": "国100 地歴公民50(1科目) 数100(IA・ⅡBC) 理100(物化生地から2) 英100(R50・L50) 情報50",
    "kyoteNote": "理科は発展2科目（基礎不可）",
    "nijiBreakdown": "数250(Ⅲ含む)・理250(物化生から2)・英250",
    "nijiNote": "英数理均等配点",
    "results": [
      {
        "year": 2026,
        "min": 713.5,
        "avg": 765.37
      },
      {
        "year": 2025,
        "min": 806.5,
        "avg": 867.09
      }
    ],
    "suitedFor": [
      "農学・生命・食料に関心がある人",
      "英数理を均等に書ける人",
      "入学後に専門分野を選びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=055"
    ]
  },
  {
    "id": "kyushu-med-life",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "医学部 生命科学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科別",
    "quota": 12,
    "quotaNote": "2027年度（九大 令和9年度選抜要項概要）",
    "hensachi": 55,
    "kyoteRate": 76,
    "bairitsu": 3.3,
    "bairitsuYear": 2026,
    "totalMax": 1275,
    "kyoteMax": 475,
    "nijiMax": 800,
    "kyoteBreakdown": "国100 地歴公民50(1科目) 数100(IA・ⅡBC) 理100(物化生から2) 英100(R50・L50) 情報25",
    "kyoteNote": "理科は発展2科目（地学不可）",
    "nijiBreakdown": "数250(Ⅲ含む)・理250(物化生から2)・英200・面接100",
    "nijiNote": "面接100点（配点あり）",
    "results": [
      {
        "year": 2026,
        "min": 761,
        "avg": 813.11
      },
      {
        "year": 2025,
        "min": 812.25,
        "avg": 886.06
      }
    ],
    "suitedFor": [
      "生命科学の研究者を目指す人",
      "数学・理科の記述で稼げる人",
      "面接で研究意欲を語れる人"
    ],
    "footnotes": [
      "第1段階選抜: 約6倍",
      "面接は100点として総合点に含まれる",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=030"
    ]
  },
  {
    "id": "kyushu-health-nurs",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "医学部 保健学科 看護学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "専攻別",
    "quota": 58,
    "quotaNote": "2026年度募集人員（Kei-Net。2027年度は要項で確認）",
    "hensachi": 52.5,
    "kyoteRate": 66,
    "bairitsu": 1.4,
    "bairitsuYear": 2026,
    "totalMax": 875,
    "kyoteMax": 475,
    "nijiMax": 400,
    "kyoteBreakdown": "国100 地歴公民50(1科目) 数100(IA・ⅡBC) 理100(物化生地から2) 英100(R50・L50) 情報25",
    "kyoteNote": "理科は発展2科目（基礎不可）",
    "nijiBreakdown": "数100(Ⅲ除く)・理100(物化生から2)・英200",
    "nijiNote": "2次は英語の比重大。数学は数Ⅲを含まない",
    "results": [
      {
        "year": 2026,
        "min": 498.15,
        "avg": 541.25
      },
      {
        "year": 2025,
        "min": 524.8,
        "avg": 562.29
      }
    ],
    "suitedFor": [
      "看護師・保健師を目指す人",
      "英語で稼げる人",
      "共テ比率が高い試験が得意な人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍（専攻毎）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=030"
    ]
  },
  {
    "id": "kyushu-health-rad",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "医学部 保健学科 放射線技術科学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "専攻別",
    "quota": 27,
    "quotaNote": "2027年度（九大 令和9年度選抜要項概要）",
    "hensachi": 55,
    "kyoteRate": 69,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 1200,
    "kyoteMax": 500,
    "nijiMax": 700,
    "kyoteBreakdown": "国100 地歴公民50(1科目) 数100(IA・ⅡBC) 理100(物化生地から2) 英100(R50・L50) 情報50",
    "kyoteNote": "理科は発展2科目（基礎不可）",
    "nijiBreakdown": "数250(Ⅲ含む)・理250(物理必須＋化学or生物)・英200",
    "nijiNote": "2次理科は物理必須",
    "results": [
      {
        "year": 2026,
        "min": 620.5,
        "avg": 664.48
      },
      {
        "year": 2025,
        "min": 731.5,
        "avg": 803.25
      }
    ],
    "suitedFor": [
      "診療放射線技師を目指す人",
      "物理が得意な人",
      "数学・理科の記述で稼げる人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍（専攻毎）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=030"
    ]
  },
  {
    "id": "kyushu-health-lab",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "医学部 保健学科 検査技術科学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "専攻別",
    "quota": 27,
    "quotaNote": "2027年度（九大 令和9年度選抜要項概要）",
    "hensachi": 55,
    "kyoteRate": 68,
    "bairitsu": 1.2,
    "bairitsuYear": 2026,
    "totalMax": 1175,
    "kyoteMax": 475,
    "nijiMax": 700,
    "kyoteBreakdown": "国100 地歴公民50(1科目) 数100(IA・ⅡBC) 理100(物化生地から2) 英100(R50・L50) 情報25",
    "kyoteNote": "理科は発展2科目（基礎不可）",
    "nijiBreakdown": "数250(Ⅲ含む)・理250(化学必須＋物理or生物)・英200",
    "nijiNote": "2次理科は化学必須",
    "results": [
      {
        "year": 2026,
        "min": 523.5,
        "avg": 625.72
      },
      {
        "year": 2025,
        "min": 696,
        "avg": 779.53
      }
    ],
    "suitedFor": [
      "臨床検査技師を目指す人",
      "化学が得意な人",
      "数学・理科の記述で稼げる人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍（専攻毎）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=030"
    ]
  },
  {
    "id": "kyushu-pharm-sci",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "薬学部 創薬科学科",
    "category": "薬",
    "isMedical": false,
    "quotaLabel": "学科別",
    "quota": 45,
    "quotaNote": "2027年度（九大 令和9年度選抜要項概要）",
    "hensachi": 57.5,
    "kyoteRate": 77,
    "bairitsu": 1.5,
    "bairitsuYear": 2026,
    "totalMax": 1200,
    "kyoteMax": 500,
    "nijiMax": 700,
    "kyoteBreakdown": "国100 地歴公民50(1科目) 数100(IA・ⅡBC) 理100(化学必須＋物or生) 英100(R50・L50) 情報50",
    "kyoteNote": "理科は発展2科目（化学必須）",
    "nijiBreakdown": "数250(Ⅲ含む)・理250(物化生から2)・英200",
    "nijiNote": "面接なし（臨床薬学科と異なる）",
    "results": [
      {
        "year": 2026,
        "min": 663.5,
        "avg": 766.86
      },
      {
        "year": 2025,
        "min": 840,
        "avg": 898.36
      }
    ],
    "suitedFor": [
      "創薬研究者を目指す人",
      "化学が得意な人",
      "数学・理科の記述で稼げる人"
    ],
    "footnotes": [
      "第1段階選抜は行わない（令和9年度選抜要項概要）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学の令和9年度選抜要項概要と総点を照合。科目条件は募集要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=040"
    ]
  },
  {
    "id": "kyushu-let",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "文学部 人文学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学部一括",
    "quota": 109,
    "quotaNote": "2027年度",
    "hensachi": 60,
    "kyoteRate": 76,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 775,
    "kyoteMax": 275,
    "nijiMax": 500,
    "kyoteBreakdown": "国50 地歴公民50(2科目) 数50(IA・ⅡBC) 理50(基礎2or発展2) 英50(R25・L25) 情報25",
    "kyoteNote": "共テは圧縮配点",
    "nijiBreakdown": "国150・地歴100(1科目)・数100・英150",
    "nijiNote": "国語記述あり。2次に地歴を課す",
    "results": [
      {
        "year": 2026,
        "min": 509.75,
        "avg": 542.31
      },
      {
        "year": 2025,
        "min": 478.5,
        "avg": 512.9
      }
    ],
    "suitedFor": [
      "2次で地歴の論述もこなせる人",
      "英語・国語の記述が得意な人",
      "2次比率の高い試験で逆転したい人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "2次配点は九州大学 令和9年度選抜要項の概要で確認。共テ配点はKei-Net・パスナビ掲載値",
      "合否成績はKei-Net掲載値",
      "倍率は受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://www.kyushu-u.ac.jp/f/66629/R9_gaiyo_3-1.2.3.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=005"
    ]
  },
  {
    "id": "kyushu-law",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "法学部",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学部一括",
    "quota": 146,
    "quotaNote": "2027年度",
    "hensachi": 60,
    "kyoteRate": 77,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 950,
    "kyoteMax": 350,
    "nijiMax": 600,
    "kyoteBreakdown": "国50 地歴公民100(2科目) 数50(IA・ⅡBC) 理50(基礎2or発展2) 英50(R25・L25) 情報50",
    "kyoteNote": "共テは圧縮配点",
    "nijiBreakdown": "国200・数200・英200",
    "nijiNote": "国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 614.25,
        "avg": 650.35
      },
      {
        "year": 2025,
        "min": 597.75,
        "avg": 639.24
      }
    ],
    "suitedFor": [
      "英数国を均等に書ける人",
      "2次重視で逆転を狙う人",
      "数学を得点源にできる文系"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "2次配点は九州大学 令和9年度選抜要項の概要で確認。共テ配点はKei-Net・パスナビ掲載値",
      "合否成績はKei-Net掲載値",
      "倍率は受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://www.kyushu-u.ac.jp/f/66629/R9_gaiyo_3-1.2.3.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=015"
    ]
  },
  {
    "id": "kyushu-econ",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "経済学部 経済・経営学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学科別",
    "quota": 93,
    "quotaNote": "2027年度",
    "hensachi": 60,
    "kyoteRate": 80,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 1075,
    "kyoteMax": 475,
    "nijiMax": 600,
    "kyoteBreakdown": "国50 地歴公民200(2科目) 数50(IA・ⅡBC) 理50(基礎2or発展2) 英100(R50・L50) 情報25",
    "kyoteNote": "共テ地歴公民・英語の比重が大きい",
    "nijiBreakdown": "国200・数200・英200",
    "nijiNote": "国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 737.25,
        "avg": 775.12
      },
      {
        "year": 2025,
        "min": 697.5,
        "avg": 743.99
      }
    ],
    "suitedFor": [
      "共テ地歴公民で高得点を取れる人",
      "英数国を均等に書ける人",
      "共テ8割を安定して取れる人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "2次配点は九州大学 令和9年度選抜要項の概要で確認。共テ配点はKei-Net・パスナビ掲載値",
      "合否成績はKei-Net掲載値",
      "倍率は受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://www.kyushu-u.ac.jp/f/66629/R9_gaiyo_3-1.2.3.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=020"
    ]
  },
  {
    "id": "kyushu-eng-1",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "工学部 Ⅰ群（電気情報工学科）",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "学科群（Ⅰ群）",
    "quota": 118,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 57.5,
    "kyoteRate": 77,
    "bairitsu": 1.4,
    "bairitsuYear": 2026,
    "totalMax": 1220,
    "kyoteMax": 520,
    "nijiMax": 700,
    "kyoteBreakdown": "国100 地歴公民50(1科目) 数100(IA・ⅡBC) 理100(物理・化学) 英100(R50・L50) 情報70",
    "kyoteNote": "共テ情報の配点がやや大きい",
    "nijiBreakdown": "数250・理250(物理・化学)・英200",
    "nijiNote": "理科は物理・化学指定",
    "results": [
      {
        "year": 2026,
        "min": 719.4,
        "avg": 796.62
      },
      {
        "year": 2025,
        "min": 885.2,
        "avg": 943.07
      }
    ],
    "suitedFor": [
      "電気・情報系を学びたい人",
      "物理・化学がそろって得意な人",
      "共テ情報Ⅰでも稼げる人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍（工学部Ⅰ～Ⅵ群）",
      "2026年度は倍率1.4倍・最低点が前年から大きく低下（年度差に注意）",
      "2次配点は九州大学 令和9年度選抜要項の概要で確認。共テ配点はKei-Net・パスナビ掲載値",
      "合否成績はKei-Net掲載値",
      "倍率は受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://www.kyushu-u.ac.jp/f/66629/R9_gaiyo_3-1.2.3.pdf"
    ]
  },
  {
    "id": "kyushu-med",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "医学部 医学科",
    "category": "医",
    "isMedical": true,
    "quotaLabel": "一般枠",
    "quota": 105,
    "quotaNote": "2027年度",
    "hensachi": 67.5,
    "kyoteRate": 85,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 1175,
    "kyoteMax": 475,
    "nijiMax": 700,
    "kyoteBreakdown": "国100 地歴公民50(1科目) 数100(IA・ⅡBC) 理100(物化生から2) 英100(L50含む) 情報25",
    "kyoteNote": "理科は発展2科目",
    "nijiBreakdown": "数250・理250(2科目)・英200・面接(点数なし)",
    "nijiNote": "面接は総合判定の判断資料（配点なし）。2次理科はパスナビで物理・化学と表記（要確認）",
    "results": [
      {
        "year": 2026,
        "min": 853.75,
        "avg": 927.79
      },
      {
        "year": 2025,
        "min": 978.75,
        "avg": 1013.54
      }
    ],
    "suitedFor": [
      "数学・理科の記述で稼げる人",
      "共テ85%以上を安定させられる人",
      "面接で適性を示せる人"
    ],
    "footnotes": [
      "第1段階選抜: 約2.5倍",
      "面接は点数化せず総合判定の資料",
      "2次配点は九州大学 令和9年度選抜要項の概要で確認。共テ配点はKei-Net・パスナビ掲載値",
      "合否成績はKei-Net掲載値",
      "倍率は受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://www.kyushu-u.ac.jp/f/66629/R9_gaiyo_3-1.2.3.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=030"
    ]
  },
  {
    "id": "kyushu-dent",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "歯学部 歯学科",
    "category": "歯",
    "isMedical": false,
    "quotaLabel": "学部一括",
    "quota": 37,
    "quotaNote": "2027年度",
    "hensachi": 57.5,
    "kyoteRate": 74,
    "bairitsu": 1.7,
    "bairitsuYear": 2026,
    "totalMax": 1175,
    "kyoteMax": 475,
    "nijiMax": 700,
    "kyoteBreakdown": "国100 地歴公民50(1科目) 数100(IA・ⅡBC) 理100(物化生から2) 英100(L50含む) 情報25",
    "kyoteNote": "理科は発展2科目",
    "nijiBreakdown": "数250・理250(物化生から2)・英200・面接(点数なし)",
    "nijiNote": "面接は総合判定の判断資料",
    "results": [
      {
        "year": 2026,
        "min": 584.25,
        "avg": 683.13
      },
      {
        "year": 2025,
        "min": 767,
        "avg": 826.71
      }
    ],
    "suitedFor": [
      "歯科医師を目指す人",
      "数学・理科で稼げる人",
      "面接で意欲を伝えられる人"
    ],
    "footnotes": [
      "第1段階選抜: 約6倍",
      "面接は点数化せず総合判定の資料",
      "2次配点は九州大学 令和9年度選抜要項の概要で確認。共テ配点はKei-Net・パスナビ掲載値",
      "合否成績はKei-Net掲載値",
      "倍率は受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://www.kyushu-u.ac.jp/f/66629/R9_gaiyo_3-1.2.3.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=035"
    ]
  },
  {
    "id": "kyushu-pharm-clin",
    "univ": "九州大学",
    "univShort": "九大",
    "faculty": "薬学部 臨床薬学科",
    "category": "薬",
    "isMedical": false,
    "quotaLabel": "学科別",
    "quota": null,
    "quotaNote": "前期募集人員は未確認（要項で要確認）",
    "hensachi": 60,
    "kyoteRate": 82,
    "bairitsu": 1.7,
    "bairitsuYear": 2026,
    "totalMax": 1200,
    "kyoteMax": 500,
    "nijiMax": 700,
    "kyoteBreakdown": "国100 地歴公民50(1科目) 数100(IA・ⅡBC) 理100(化学必須＋物or生) 英100(L50含む) 情報50",
    "kyoteNote": "理科は発展2科目",
    "nijiBreakdown": "数250・理250(物化生から2)・英200・面接(点数なし)",
    "nijiNote": "面接は総合判定の判断資料",
    "results": [
      {
        "year": 2026,
        "min": 743,
        "avg": 803.29
      },
      {
        "year": 2025,
        "min": 859.5,
        "avg": 921.34
      }
    ],
    "suitedFor": [
      "薬剤師を目指す人",
      "化学が得意な人",
      "面接で志望動機を語れる人"
    ],
    "footnotes": [
      "第1段階選抜: 約3倍",
      "2次配点は九州大学 令和9年度選抜要項の概要で確認。共テ配点はKei-Net・パスナビ掲載値",
      "合否成績はKei-Net掲載値",
      "倍率は受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1405/general/border_rate",
      "https://search.keinet.ne.jp/1405/general/exam_subject",
      "https://search.keinet.ne.jp/1405/general/exam_result",
      "https://www.kyushu-u.ac.jp/f/66624/R9_gaiyomatome.pdf",
      "https://www.kyushu-u.ac.jp/f/66629/R9_gaiyo_3-1.2.3.pdf",
      "https://passnavi.obunsha.co.jp/univ/0820/subject/?facultyID=040"
    ]
  },
  {
    "id": "hokudai-let",
    "univ": "北海道大学",
    "univShort": "北大",
    "faculty": "文学部 人文科学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学部別入試",
    "quota": 118,
    "quotaNote": "2027年度",
    "hensachi": 62.5,
    "kyoteRate": 78,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 765,
    "kyoteMax": 315,
    "nijiMax": 450,
    "kyoteBreakdown": "国60 地歴公民80(2科目) 数60(IA・ⅡBC) 理40 英60(R30・L30) 情報15",
    "kyoteNote": "理科の選択方法（基礎/発展）は要項で確認",
    "nijiBreakdown": "英150・国150・数または地歴150",
    "nijiNote": "国語記述あり。数学と地歴（地理・日本史・世界史）から選択",
    "results": [
      {
        "year": 2026,
        "min": 566.45,
        "avg": 597.79
      }
    ],
    "suitedFor": [
      "最初から文学部で学びたい人",
      "数学か地歴を選んで戦いたい人",
      "2次の英国で稼げる人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "2025年度の合格者成績は総点750点満点で配点が異なるため非掲載",
      "合否成績はKei-Net掲載値（2026年度）",
      "倍率は受験者÷合格者（Kei-Net）",
      "総点（共テ315・個別450）は大学の令和9年度入学者選抜要項で確認。科目別配点はKei-Net掲載値"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf"
    ]
  },
  {
    "id": "hokudai-edu",
    "univ": "北海道大学",
    "univShort": "北大",
    "faculty": "教育学部 教育学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学部別入試",
    "quota": 20,
    "quotaNote": "2027年度",
    "hensachi": 62.5,
    "kyoteRate": 78,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 765,
    "kyoteMax": 315,
    "nijiMax": 450,
    "kyoteBreakdown": "国60 地歴公民80(2科目) 数60(IA・ⅡBC) 理40 英60(R30・L30) 情報15",
    "kyoteNote": "理科の選択方法（基礎/発展）は要項で確認",
    "nijiBreakdown": "英150・数150・国150",
    "nijiNote": "国語記述あり。数学は数Ⅲを含まない",
    "results": [
      {
        "year": 2026,
        "min": 567.35,
        "avg": 596.61
      }
    ],
    "suitedFor": [
      "教育学を最初から学びたい人",
      "英数国を均等に書ける人",
      "少人数の募集に挑める人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "2025年度の合格者成績は総点750点満点で配点が異なるため非掲載",
      "合否成績はKei-Net掲載値（2026年度）",
      "倍率は受験者÷合格者（Kei-Net）",
      "総点（共テ315・個別450）は大学の令和9年度入学者選抜要項で確認。科目別配点はKei-Net掲載値"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf"
    ]
  },
  {
    "id": "hokudai-econ",
    "univ": "北海道大学",
    "univShort": "北大",
    "faculty": "経済学部",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学部別入試",
    "quota": 140,
    "quotaNote": "2027年度",
    "hensachi": 60,
    "kyoteRate": 77,
    "bairitsu": 2.3,
    "bairitsuYear": 2026,
    "totalMax": 765,
    "kyoteMax": 315,
    "nijiMax": 450,
    "kyoteBreakdown": "国60 地歴公民80(2科目) 数60(IA・ⅡBC) 理40 英60(R30・L30) 情報15",
    "kyoteNote": "理科の選択方法（基礎/発展）は要項で確認",
    "nijiBreakdown": "英150・数150・国150",
    "nijiNote": "国語記述あり。数学は数Ⅲを含まない",
    "results": [
      {
        "year": 2026,
        "min": 575.85,
        "avg": 605.84
      }
    ],
    "suitedFor": [
      "最初から経済・経営を学びたい人",
      "英数国を均等に書ける人",
      "数学を得点源にできる文系"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "2025年度の合格者成績は総点750点満点で配点が異なるため非掲載",
      "合否成績はKei-Net掲載値（2026年度）",
      "倍率は受験者÷合格者（Kei-Net）",
      "総点（共テ315・個別450）は大学の令和9年度入学者選抜要項で確認。科目別配点はKei-Net掲載値"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf"
    ]
  },
  {
    "id": "hokudai-sogo-ri-chem",
    "univ": "北海道大学",
    "univShort": "北大",
    "faculty": "総合入試理系（化学重点選抜群）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "総合入試・化学重点",
    "quota": 240,
    "quotaNote": "2027年度",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 765,
    "kyoteMax": 315,
    "nijiMax": 450,
    "kyoteBreakdown": "国80 地歴公民40(1科目) 数60(IA・ⅡBC) 理60(2科目) 英60(R30・L30) 情報15",
    "kyoteNote": "理科は発展2科目",
    "nijiBreakdown": "数150(Ⅲ含む)・理150(化学100＋物生地から1科目50)・英150",
    "nijiNote": "化学必須・化学重点配点",
    "results": [
      {
        "year": 2026,
        "min": 523.15,
        "avg": 558.34
      }
    ],
    "suitedFor": [
      "化学が最大の得点源の人",
      "入学後に学部を選びたい人",
      "化学・材料・薬系を考える人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "2025年度の合格者成績は総点750点満点で配点が異なるため非掲載",
      "合否成績はKei-Net掲載値（2026年度）",
      "倍率は受験者÷合格者（Kei-Net）",
      "総点（共テ315・個別450）は大学の令和9年度入学者選抜要項で確認。科目別配点はKei-Net掲載値"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf"
    ]
  },
  {
    "id": "hokudai-sogo-ri-bio",
    "univ": "北海道大学",
    "univShort": "北大",
    "faculty": "総合入試理系（生物重点選抜群）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "総合入試・生物重点",
    "quota": 169,
    "quotaNote": "2027年度",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 2.3,
    "bairitsuYear": 2026,
    "totalMax": 765,
    "kyoteMax": 315,
    "nijiMax": 450,
    "kyoteBreakdown": "国80 地歴公民40(1科目) 数60(IA・ⅡBC) 理60(2科目) 英60(R30・L30) 情報15",
    "kyoteNote": "理科は発展2科目",
    "nijiBreakdown": "数150(Ⅲ含む)・理150(生物100＋物化地から1科目50)・英150",
    "nijiNote": "生物必須・生物重点配点",
    "results": [
      {
        "year": 2026,
        "min": 513.75,
        "avg": 554.45
      }
    ],
    "suitedFor": [
      "生物が最大の得点源の人",
      "農・生命・医療系を考える人",
      "入学後に学部を選びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "2025年度の合格者成績は総点750点満点で配点が異なるため非掲載",
      "合否成績はKei-Net掲載値（2026年度）",
      "倍率は受験者÷合格者（Kei-Net）",
      "総点（共テ315・個別450）は大学の令和9年度入学者選抜要項で確認。科目別配点はKei-Net掲載値"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf"
    ]
  },
  {
    "id": "hokudai-sogo-ri-gen",
    "univ": "北海道大学",
    "univShort": "北大",
    "faculty": "総合入試理系（総合科学選抜群）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "総合入試・総合科学",
    "quota": 253,
    "quotaNote": "2027年度",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 765,
    "kyoteMax": 315,
    "nijiMax": 450,
    "kyoteBreakdown": "国80 地歴公民40(1科目) 数60(IA・ⅡBC) 理60(2科目) 英60(R30・L30) 情報15",
    "kyoteNote": "理科は発展2科目",
    "nijiBreakdown": "数150(Ⅲ含む)・理150(物化生地から2)・英150",
    "nijiNote": "理科2科目を均等に選択",
    "results": [
      {
        "year": 2026,
        "min": 544.9,
        "avg": 580.99
      }
    ],
    "suitedFor": [
      "理科2科目をバランスよく取れる人",
      "入学後に学部を選びたい人",
      "英数理を均等に書ける人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "2025年度の合格者成績は総点750点満点で配点が異なるため非掲載",
      "合否成績はKei-Net掲載値（2026年度）",
      "倍率は受験者÷合格者（Kei-Net）",
      "総点（共テ315・個別450）は大学の令和9年度入学者選抜要項で確認。科目別配点はKei-Net掲載値"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf"
    ]
  },
  {
    "id": "hokudai-fish",
    "univ": "北海道大学",
    "univShort": "北大",
    "faculty": "水産学部",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学部別入試",
    "quota": 105,
    "quotaNote": "2027年度（2026年度は112名）",
    "hensachi": 55,
    "kyoteRate": 72,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 765,
    "kyoteMax": 315,
    "nijiMax": 450,
    "kyoteBreakdown": "国80 地歴公民40(1科目) 数60(IA・ⅡBC) 理60(2科目) 英60(R30・L30) 情報15",
    "kyoteNote": "理科は発展2科目",
    "nijiBreakdown": "数150(Ⅲ含む)・理150(物化生地から2)・英150",
    "nijiNote": "",
    "results": [
      {
        "year": 2026,
        "min": 490.05,
        "avg": 526.52
      }
    ],
    "suitedFor": [
      "海洋・水産資源に関心がある人",
      "英数理を均等に書ける人",
      "最初から水産学を学びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "2025年度の合格者成績は総点750点満点で配点が異なるため非掲載",
      "合否成績はKei-Net掲載値（2026年度）",
      "倍率は受験者÷合格者（Kei-Net）",
      "配点はKei-Net掲載の2027年度値（大学要項の表は未確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf"
    ]
  },
  {
    "id": "hokudai-health-nurs",
    "univ": "北海道大学",
    "univShort": "北大",
    "faculty": "医学部 保健学科 看護学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "専攻別",
    "quota": 60,
    "quotaNote": "2027年度",
    "hensachi": 50,
    "kyoteRate": 64,
    "bairitsu": 1.7,
    "bairitsuYear": 2026,
    "totalMax": 765,
    "kyoteMax": 315,
    "nijiMax": 450,
    "kyoteBreakdown": "国80 地歴公民40(1科目) 数60(IA・ⅡBC) 理60(2科目) 英60(R30・L30) 情報15",
    "kyoteNote": "理科は2科目",
    "nijiBreakdown": "数150(数Ⅲ除く)・理150(生物必須＋物理or化学)・英150",
    "nijiNote": "2次理科は生物必須",
    "results": [
      {
        "year": 2026,
        "min": 464.15,
        "avg": 514.41
      }
    ],
    "suitedFor": [
      "看護師・保健師を目指す人",
      "生物が得意な人",
      "英数理を均等に書ける人"
    ],
    "footnotes": [
      "第1段階選抜: 約5倍",
      "2025年度の合格者成績は総点750点満点で配点が異なるため非掲載",
      "合否成績はKei-Net掲載値（2026年度）",
      "倍率は受験者÷合格者（Kei-Net）",
      "総点（共テ315・個別450）は大学の令和9年度入学者選抜要項で確認。科目別配点はKei-Net掲載値"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf"
    ]
  },
  {
    "id": "hokudai-health-rad",
    "univ": "北海道大学",
    "univShort": "北大",
    "faculty": "医学部 保健学科 放射線技術科学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "専攻別",
    "quota": 28,
    "quotaNote": "2027年度",
    "hensachi": 52.5,
    "kyoteRate": 69,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 765,
    "kyoteMax": 315,
    "nijiMax": 450,
    "kyoteBreakdown": "国80 地歴公民40(1科目) 数60(IA・ⅡBC) 理60(2科目) 英60(R30・L30) 情報15",
    "kyoteNote": "理科は2科目",
    "nijiBreakdown": "数150(Ⅲ含む)・理150(物理必須＋化学or生物)・英150",
    "nijiNote": "2次理科は物理必須",
    "results": [
      {
        "year": 2026,
        "min": 482.85,
        "avg": 519.05
      }
    ],
    "suitedFor": [
      "診療放射線技師を目指す人",
      "物理が得意な人",
      "英数理を均等に書ける人"
    ],
    "footnotes": [
      "第1段階選抜: 約5倍",
      "2025年度の合格者成績は総点750点満点で配点が異なるため非掲載",
      "合否成績はKei-Net掲載値（2026年度）",
      "倍率は受験者÷合格者（Kei-Net）",
      "総点（共テ315・個別450）は大学の令和9年度入学者選抜要項で確認。科目別配点はKei-Net掲載値"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf"
    ]
  },
  {
    "id": "hokudai-health-lab",
    "univ": "北海道大学",
    "univShort": "北大",
    "faculty": "医学部 保健学科 検査技術科学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "専攻別",
    "quota": 30,
    "quotaNote": "2027年度",
    "hensachi": 55,
    "kyoteRate": 70,
    "bairitsu": 3.2,
    "bairitsuYear": 2026,
    "totalMax": 765,
    "kyoteMax": 315,
    "nijiMax": 450,
    "kyoteBreakdown": "国80 地歴公民40(1科目) 数60(IA・ⅡBC) 理60(2科目) 英60(R30・L30) 情報15",
    "kyoteNote": "理科は2科目",
    "nijiBreakdown": "数150(Ⅲ含む)・理150(化学必須＋物理or生物)・英150",
    "nijiNote": "2次理科は化学必須",
    "results": [
      {
        "year": 2026,
        "min": 481.75,
        "avg": 505.76
      }
    ],
    "suitedFor": [
      "臨床検査技師を目指す人",
      "化学が得意な人",
      "英数理を均等に書ける人"
    ],
    "footnotes": [
      "第1段階選抜: 約5倍",
      "2025年度の合格者成績は総点750点満点で配点が異なるため非掲載",
      "合否成績はKei-Net掲載値（2026年度）",
      "倍率は受験者÷合格者（Kei-Net）",
      "総点（共テ315・個別450）は大学の令和9年度入学者選抜要項で確認。科目別配点はKei-Net掲載値"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf"
    ]
  },
  {
    "id": "hokudai-health-pt",
    "univ": "北海道大学",
    "univShort": "北大",
    "faculty": "医学部 保健学科 理学療法学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "専攻別",
    "quota": 13,
    "quotaNote": "2027年度",
    "hensachi": 52.5,
    "kyoteRate": 70,
    "bairitsu": 2.3,
    "bairitsuYear": 2026,
    "totalMax": 765,
    "kyoteMax": 315,
    "nijiMax": 450,
    "kyoteBreakdown": "国80 地歴公民40(1科目) 数60(IA・ⅡBC) 理60(2科目) 英60(R30・L30) 情報15",
    "kyoteNote": "理科は2科目",
    "nijiBreakdown": "数150(Ⅲ含む)・理150(物化生から2)・英150",
    "nijiNote": "",
    "results": [
      {
        "year": 2026,
        "min": 474.7,
        "avg": 509.44
      }
    ],
    "suitedFor": [
      "理学療法士を目指す人",
      "理科2科目を自由に選びたい人",
      "英数理を均等に書ける人"
    ],
    "footnotes": [
      "第1段階選抜: 約5倍",
      "2025年度の合格者成績は総点750点満点で配点が異なるため非掲載",
      "合否成績はKei-Net掲載値（2026年度）",
      "倍率は受験者÷合格者（Kei-Net）",
      "総点（共テ315・個別450）は大学の令和9年度入学者選抜要項で確認。科目別配点はKei-Net掲載値"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf"
    ]
  },
  {
    "id": "hokudai-health-ot",
    "univ": "北海道大学",
    "univShort": "北大",
    "faculty": "医学部 保健学科 作業療法学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "専攻別",
    "quota": 14,
    "quotaNote": "2027年度",
    "hensachi": 50,
    "kyoteRate": 63,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 765,
    "kyoteMax": 315,
    "nijiMax": 450,
    "kyoteBreakdown": "国80 地歴公民40(1科目) 数60(IA・ⅡBC) 理60(2科目) 英60(R30・L30) 情報15",
    "kyoteNote": "理科は2科目",
    "nijiBreakdown": "数150(数Ⅲ除く)・理150(物化生から2)・英150",
    "nijiNote": "2次数学は数Ⅲを含まない",
    "results": [
      {
        "year": 2026,
        "min": 461.4,
        "avg": 500.59
      }
    ],
    "suitedFor": [
      "作業療法士を目指す人",
      "数Ⅲなしで受験したい人",
      "英数理を均等に書ける人"
    ],
    "footnotes": [
      "第1段階選抜: 約5倍",
      "2025年度の合格者成績は総点750点満点で配点が異なるため非掲載",
      "合否成績はKei-Net掲載値（2026年度）",
      "倍率は受験者÷合格者（Kei-Net）",
      "総点（共テ315・個別450）は大学の令和9年度入学者選抜要項で確認。科目別配点はKei-Net掲載値"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf"
    ]
  },
  {
    "id": "hokudai-sogo-bun",
    "univ": "北海道大学",
    "univShort": "北大",
    "faculty": "総合入試文系",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "総合入試（1年次後に学部移行）",
    "quota": 95,
    "quotaNote": "2027年度（国際総合入試5名は別）",
    "hensachi": 62.5,
    "kyoteRate": 78,
    "bairitsu": 3.6,
    "bairitsuYear": 2026,
    "totalMax": 765,
    "kyoteMax": 315,
    "nijiMax": 450,
    "kyoteBreakdown": "国60 地歴公民80(2科目) 数60(IA・ⅡBC) 理40 英60(R30・L30) 情報15",
    "kyoteNote": "理科は基礎2科目または発展1科目",
    "nijiBreakdown": "英150・国150・数または地歴公民150",
    "nijiNote": "国語記述あり。数学と地歴公民から選択",
    "results": [
      {
        "year": 2026,
        "min": 556.75,
        "avg": 582.68
      }
    ],
    "suitedFor": [
      "入学後に学部を選びたい人",
      "数学か地歴を選んで戦いたい人",
      "2次の英国で稼げる人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "2025年度の合格者成績は総点750点（医・歯825点）満点で配点が異なるため非掲載",
      "合否成績はKei-Net掲載値（2026年度）",
      "倍率は受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf"
    ]
  },
  {
    "id": "hokudai-law",
    "univ": "北海道大学",
    "univShort": "北大",
    "faculty": "法学部 法学課程",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学部別入試",
    "quota": 140,
    "quotaNote": "2027年度",
    "hensachi": 60,
    "kyoteRate": 77,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 765,
    "kyoteMax": 315,
    "nijiMax": 450,
    "kyoteBreakdown": "国60 地歴公民80(2科目) 数60(IA・ⅡBC) 理40 英60(R30・L30) 情報15",
    "kyoteNote": "",
    "nijiBreakdown": "英150・数150・国150",
    "nijiNote": "国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 570.95,
        "avg": 598.97
      }
    ],
    "suitedFor": [
      "最初から法学を学びたい人",
      "英数国を均等に書ける人",
      "共テ文系科目が安定する人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "2025年度の合格者成績は総点750点（医・歯825点）満点で配点が異なるため非掲載",
      "合否成績はKei-Net掲載値（2026年度）",
      "倍率は受験者÷合格者（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf"
    ]
  },
  {
    "id": "hokudai-sogo-ri-math",
    "univ": "北海道大学",
    "univShort": "北大",
    "faculty": "総合入試理系（数学重点選抜群）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "総合入試・数学重点",
    "quota": 133,
    "quotaNote": "2027年度",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 3.9,
    "bairitsuYear": 2026,
    "totalMax": 765,
    "kyoteMax": 315,
    "nijiMax": 450,
    "kyoteBreakdown": "国80 地歴公民40(1科目) 数60(IA・ⅡBC) 理60(2科目) 英60(R30・L30) 情報15",
    "kyoteNote": "",
    "nijiBreakdown": "数200・理100(2科目)・英150",
    "nijiNote": "数学重点配点",
    "results": [
      {
        "year": 2026,
        "min": 525.07,
        "avg": 557.41
      }
    ],
    "suitedFor": [
      "数学が最大の得点源の人",
      "入学後に学部を選びたい人",
      "理科より数学で勝負したい人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "2025年度の合格者成績は総点750点（医・歯825点）満点で配点が異なるため非掲載",
      "合否成績はKei-Net掲載値（2026年度）",
      "倍率は受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf"
    ]
  },
  {
    "id": "hokudai-sogo-ri-phys",
    "univ": "北海道大学",
    "univShort": "北大",
    "faculty": "総合入試理系（物理重点選抜群）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "総合入試・物理重点",
    "quota": 239,
    "quotaNote": "2027年度",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 765,
    "kyoteMax": 315,
    "nijiMax": 450,
    "kyoteBreakdown": "国80 地歴公民40(1科目) 数60(IA・ⅡBC) 理60(2科目) 英60(R30・L30) 情報15",
    "kyoteNote": "",
    "nijiBreakdown": "数150・理150(物理100＋他1科目50)・英150",
    "nijiNote": "物理必須・物理重点配点",
    "results": [
      {
        "year": 2026,
        "min": 533.6,
        "avg": 565
      }
    ],
    "suitedFor": [
      "物理が得意な理系",
      "工学系への移行を考える人",
      "英数理をバランスよく取れる人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍",
      "2025年度の合格者成績は総点750点（医・歯825点）満点で配点が異なるため非掲載",
      "合否成績はKei-Net掲載値（2026年度）",
      "倍率は受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf"
    ]
  },
  {
    "id": "hokudai-vet",
    "univ": "北海道大学",
    "univShort": "北大",
    "faculty": "獣医学部 共同獣医学課程",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学部別入試",
    "quota": 20,
    "quotaNote": "2027年度",
    "hensachi": 67.5,
    "kyoteRate": 86,
    "bairitsu": 4.5,
    "bairitsuYear": 2026,
    "totalMax": 765,
    "kyoteMax": 315,
    "nijiMax": 450,
    "kyoteBreakdown": "国80 地歴公民40(1科目) 数60(IA・ⅡBC) 理60(2科目) 英60(R30・L30) 情報15",
    "kyoteNote": "",
    "nijiBreakdown": "数150・理150(2科目)・英150",
    "nijiNote": "",
    "results": [
      {
        "year": 2026,
        "min": 636.1,
        "avg": 655.29
      }
    ],
    "suitedFor": [
      "獣医師を目指す人",
      "共テで9割近く取れる人",
      "少人数の高倍率に挑める人"
    ],
    "footnotes": [
      "第1段階選抜: 約6倍",
      "2025年度の合格者成績は総点750点（医・歯825点）満点で配点が異なるため非掲載",
      "合否成績はKei-Net掲載値（2026年度）",
      "倍率は受験者÷合格者（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf",
      "https://passnavi.obunsha.co.jp/univ/0010/border/?facultyID=045"
    ]
  },
  {
    "id": "hokudai-med",
    "univ": "北海道大学",
    "univShort": "北大",
    "faculty": "医学部 医学科",
    "category": "医",
    "isMedical": true,
    "quotaLabel": "一般枠",
    "quota": 85,
    "quotaNote": "2027年度（フロンティア入試5名は別）",
    "hensachi": 65,
    "kyoteRate": 84,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 840,
    "kyoteMax": 315,
    "nijiMax": 525,
    "kyoteBreakdown": "国80 地歴公民40(1科目) 数60(IA・ⅡBC) 理60(物理必須＋化学or生物) 英60(R30・L30) 情報15",
    "kyoteNote": "共テ理科は物理必須（2027年度要項）",
    "nijiBreakdown": "数150・理150(物化生から2)・英150・面接75",
    "nijiNote": "面接あり",
    "results": [
      {
        "year": 2026,
        "min": 684.25,
        "avg": 714.62
      }
    ],
    "suitedFor": [
      "共テで物理を選択できる人",
      "英数理を均等に仕上げた人",
      "面接に備えられる人"
    ],
    "footnotes": [
      "第1段階選抜: 約3.5倍",
      "面接75点",
      "Kei-Netは2次理科を物理必須と表記。大学要項では共テ理科が物理必須・2次は物化生から2（要確認）",
      "2025年度の合格者成績は総点750点（医・歯825点）満点で配点が異なるため非掲載",
      "合否成績はKei-Net掲載値（2026年度）",
      "倍率は受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf"
    ]
  },
  {
    "id": "hokudai-dent",
    "univ": "北海道大学",
    "univShort": "北大",
    "faculty": "歯学部 歯学科",
    "category": "歯",
    "isMedical": false,
    "quotaLabel": "一般枠",
    "quota": 38,
    "quotaNote": "2027年度（フロンティア入試5名は別）",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 840,
    "kyoteMax": 315,
    "nijiMax": 525,
    "kyoteBreakdown": "国80 地歴公民40(1科目) 数60(IA・ⅡBC) 理60(2科目) 英60(R30・L30) 情報15",
    "kyoteNote": "理科は発展2科目（基礎不可）",
    "nijiBreakdown": "数150・理150(物化生から2)・英150・面接75",
    "nijiNote": "面接は調査書等を参考資料に実施",
    "results": [
      {
        "year": 2026,
        "min": 543.5,
        "avg": 581.58
      }
    ],
    "suitedFor": [
      "歯科医師を目指す人",
      "英数理を均等に仕上げた人",
      "面接で志望理由を語れる人"
    ],
    "footnotes": [
      "第1段階選抜: 約6倍",
      "面接75点",
      "2025年度の合格者成績は総点750点（医・歯825点）満点で配点が異なるため非掲載",
      "合否成績はKei-Net掲載値（2026年度）",
      "倍率は受験者÷合格者（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1025/general/border_rate",
      "https://search.keinet.ne.jp/1025/general/exam_subject",
      "https://search.keinet.ne.jp/1025/general/exam_result",
      "https://www.hokudai.ac.jp/admission/R09_admission.pdf",
      "https://passnavi.obunsha.co.jp/univ/0010/subject/?facultyID=035"
    ]
  },
  {
    "id": "sciencetokyo-sci",
    "univ": "東京科学大学",
    "univShort": "科学大",
    "faculty": "理学院",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学院別募集（前期・理工学系）",
    "quota": 128,
    "quotaNote": "入学後1年目は学院単位で学び、2年目に系へ所属（2027年度募集人員は河合塾・ベネッセ掲載）",
    "hensachi": 65,
    "kyoteRate": 80,
    "bairitsu": 3.9,
    "bairitsuYear": 2026,
    "totalMax": 750,
    "kyoteMax": 0,
    "nijiMax": 750,
    "kyoteBreakdown": "国 地歴公民(1) 数(IA・IIBC) 理(2科目) 外 情報（第1段階選抜のみに使用）",
    "kyoteNote": "共通テストは第1段階選抜のみに利用（合否判定の得点には含まない）",
    "nijiBreakdown": "数300・理300(物理・化学)・外150",
    "nijiNote": "国語なし。小論文・面接なし",
    "results": [
      {
        "year": 2026,
        "min": 406,
        "avg": null
      },
      {
        "year": 2025,
        "min": 479,
        "avg": null
      }
    ],
    "suitedFor": [
      "数学300点で勝負したい人",
      "物理・化学の記述が得意な人",
      "国語の2次試験を避けたい理系"
    ],
    "footnotes": [
      "共通テストは第1段階選抜のみに利用し、合否は2次750点で判定（kyoteMax=0）",
      "第1段階選抜: 河合塾掲載では約3.5倍",
      "合格最低点は2次750点満点ベース（河合塾・ベネッセ掲載）。合格者平均点は掲載なし",
      "倍率は2026年度の実質倍率（受験者÷合格者）。学院別の2026年度募集人員が未掲載のため志願倍率は算出せず"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1150/general/border_rate",
      "https://search.keinet.ne.jp/1150/general/exam_subject",
      "https://search.keinet.ne.jp/1150/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/hoshiki/ippan/",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/heikin/"
    ]
  },
  {
    "id": "sciencetokyo-eng",
    "univ": "東京科学大学",
    "univShort": "科学大",
    "faculty": "工学院",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学院別募集（前期・理工学系）",
    "quota": 261,
    "quotaNote": "入学後1年目は学院単位で学び、2年目に系へ所属（2027年度募集人員は河合塾・ベネッセ掲載）",
    "hensachi": 65,
    "kyoteRate": 81,
    "bairitsu": 3.5,
    "bairitsuYear": 2026,
    "totalMax": 750,
    "kyoteMax": 0,
    "nijiMax": 750,
    "kyoteBreakdown": "国 地歴公民(1) 数(IA・IIBC) 理(2科目) 外 情報（第1段階選抜のみに使用）",
    "kyoteNote": "共通テストは第1段階選抜のみに利用（合否判定の得点には含まない）",
    "nijiBreakdown": "数300・理300(物理・化学)・外150",
    "nijiNote": "国語なし。小論文・面接なし",
    "results": [
      {
        "year": 2026,
        "min": 393,
        "avg": null
      },
      {
        "year": 2025,
        "min": 451,
        "avg": null
      }
    ],
    "suitedFor": [
      "数学300点で勝負したい人",
      "物理・化学の記述が得意な人",
      "国語の2次試験を避けたい理系"
    ],
    "footnotes": [
      "共通テストは第1段階選抜のみに利用し、合否は2次750点で判定（kyoteMax=0）",
      "第1段階選抜: 河合塾掲載では約3.5倍",
      "合格最低点は2次750点満点ベース（河合塾・ベネッセ掲載）。合格者平均点は掲載なし",
      "倍率は2026年度の実質倍率（受験者÷合格者）。学院別の2026年度募集人員が未掲載のため志願倍率は算出せず"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1150/general/border_rate",
      "https://search.keinet.ne.jp/1150/general/exam_subject",
      "https://search.keinet.ne.jp/1150/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/hoshiki/ippan/",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/heikin/"
    ]
  },
  {
    "id": "sciencetokyo-mat",
    "univ": "東京科学大学",
    "univShort": "科学大",
    "faculty": "物質理工学院",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学院別募集（前期・理工学系）",
    "quota": 133,
    "quotaNote": "入学後1年目は学院単位で学び、2年目に系へ所属（2027年度募集人員は河合塾・ベネッセ掲載）",
    "hensachi": 65,
    "kyoteRate": 79,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 750,
    "kyoteMax": 0,
    "nijiMax": 750,
    "kyoteBreakdown": "国 地歴公民(1) 数(IA・IIBC) 理(2科目) 外 情報（第1段階選抜のみに使用）",
    "kyoteNote": "共通テストは第1段階選抜のみに利用（合否判定の得点には含まない）",
    "nijiBreakdown": "数300・理300(物理・化学)・外150",
    "nijiNote": "国語なし。小論文・面接なし",
    "results": [
      {
        "year": 2026,
        "min": 380,
        "avg": null
      },
      {
        "year": 2025,
        "min": 440,
        "avg": null
      }
    ],
    "suitedFor": [
      "化学・材料に関心がある理系",
      "数学300点で勝負したい人",
      "国語の2次試験を避けたい理系"
    ],
    "footnotes": [
      "共通テストは第1段階選抜のみに利用し、合否は2次750点で判定（kyoteMax=0）",
      "第1段階選抜: 河合塾掲載では約3.5倍",
      "合格最低点は2次750点満点ベース（河合塾・ベネッセ掲載）。合格者平均点は掲載なし",
      "倍率は2026年度の実質倍率（受験者÷合格者）。学院別の2026年度募集人員が未掲載のため志願倍率は算出せず"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1150/general/border_rate",
      "https://search.keinet.ne.jp/1150/general/exam_subject",
      "https://search.keinet.ne.jp/1150/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/hoshiki/ippan/",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/heikin/"
    ]
  },
  {
    "id": "sciencetokyo-info",
    "univ": "東京科学大学",
    "univShort": "科学大",
    "faculty": "情報理工学院",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "学院別募集（前期・理工学系）",
    "quota": 106,
    "quotaNote": "入学後1年目は学院単位で学び、2年目に系へ所属（2027年度募集人員は河合塾・ベネッセ掲載）",
    "hensachi": 65,
    "kyoteRate": 82,
    "bairitsu": 4.4,
    "bairitsuYear": 2026,
    "totalMax": 750,
    "kyoteMax": 0,
    "nijiMax": 750,
    "kyoteBreakdown": "国 地歴公民(1) 数(IA・IIBC) 理(2科目) 外 情報（第1段階選抜のみに使用）",
    "kyoteNote": "共通テストは第1段階選抜のみに利用（合否判定の得点には含まない）",
    "nijiBreakdown": "数300・理300(物理・化学)・外150",
    "nijiNote": "国語なし。小論文・面接なし",
    "results": [
      {
        "year": 2026,
        "min": 422,
        "avg": null
      },
      {
        "year": 2025,
        "min": 480,
        "avg": null
      }
    ],
    "suitedFor": [
      "数学300点で勝負したい人",
      "情報・計算機科学に進みたい人",
      "国語の2次試験を避けたい理系"
    ],
    "footnotes": [
      "共通テストは第1段階選抜のみに利用し、合否は2次750点で判定（kyoteMax=0）",
      "第1段階選抜: 河合塾掲載では約3.5倍",
      "合格最低点は2次750点満点ベース（河合塾・ベネッセ掲載）。合格者平均点は掲載なし",
      "倍率は2026年度の実質倍率（受験者÷合格者）。学院別の2026年度募集人員が未掲載のため志願倍率は算出せず"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1150/general/border_rate",
      "https://search.keinet.ne.jp/1150/general/exam_subject",
      "https://search.keinet.ne.jp/1150/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/hoshiki/ippan/",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/heikin/"
    ]
  },
  {
    "id": "sciencetokyo-life",
    "univ": "東京科学大学",
    "univShort": "科学大",
    "faculty": "生命理工学院",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学院別募集（前期・理工学系）",
    "quota": 105,
    "quotaNote": "入学後1年目は学院単位で学び、2年目に系へ所属（2027年度募集人員は河合塾・ベネッセ掲載）",
    "hensachi": 65,
    "kyoteRate": 79,
    "bairitsu": 1.4,
    "bairitsuYear": 2026,
    "totalMax": 750,
    "kyoteMax": 0,
    "nijiMax": 750,
    "kyoteBreakdown": "国 地歴公民(1) 数(IA・IIBC) 理(2科目) 外 情報（第1段階選抜のみに使用）",
    "kyoteNote": "共通テストは第1段階選抜のみに利用（合否判定の得点には含まない）",
    "nijiBreakdown": "数300・理300(物理・化学)・外150",
    "nijiNote": "国語なし。小論文・面接なし",
    "results": [
      {
        "year": 2026,
        "min": 371,
        "avg": null
      },
      {
        "year": 2025,
        "min": 430,
        "avg": null
      }
    ],
    "suitedFor": [
      "生命科学を物理・化学から学びたい人",
      "数学300点で勝負したい人",
      "国語の2次試験を避けたい理系"
    ],
    "footnotes": [
      "共通テストは第1段階選抜のみに利用し、合否は2次750点で判定（kyoteMax=0）",
      "第1段階選抜: 河合塾掲載では約3.5倍",
      "合格最低点は2次750点満点ベース（河合塾・ベネッセ掲載）。合格者平均点は掲載なし",
      "倍率は2026年度の実質倍率（受験者÷合格者）。学院別の2026年度募集人員が未掲載のため志願倍率は算出せず"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1150/general/border_rate",
      "https://search.keinet.ne.jp/1150/general/exam_subject",
      "https://search.keinet.ne.jp/1150/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/hoshiki/ippan/",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/heikin/"
    ]
  },
  {
    "id": "sciencetokyo-med",
    "univ": "東京科学大学",
    "univShort": "科学大",
    "faculty": "医学部 医学科",
    "category": "医",
    "isMedical": true,
    "quotaLabel": "一般選抜 前期日程",
    "quota": 69,
    "quotaNote": "",
    "hensachi": 70,
    "kyoteRate": 89,
    "bairitsu": 3.6,
    "bairitsuYear": 2026,
    "totalMax": 540,
    "kyoteMax": 180,
    "nijiMax": 360,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200 理200(2科目) 外200 情報100（計1000→180換算）",
    "kyoteNote": "1000点満点を180点に圧縮",
    "nijiBreakdown": "数120・理120(2科目)・外120 ＋面接",
    "nijiNote": "面接あり（配点なし）。国語なし",
    "results": [
      {
        "year": 2026,
        "min": 375.56,
        "avg": 404.39
      },
      {
        "year": 2025,
        "min": 393.3,
        "avg": 408.53
      }
    ],
    "suitedFor": [
      "数・理・英の3教科で勝負したい人",
      "国語の2次試験を避けたい人",
      "共テの比重が小さい方が良い人"
    ],
    "footnotes": [
      "共通テスト1000点を180点に換算し、2次360点と合わせて540点満点",
      "第1段階選抜: 河合塾掲載では約4倍",
      "面接は配点なし（河合塾・ベネッセ掲載）",
      "合格最低点・平均点は540点満点ベース（2026年度は河合塾、2025年度は河合塾・ベネッセ掲載）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1150/general/border_rate",
      "https://search.keinet.ne.jp/1150/general/exam_subject",
      "https://search.keinet.ne.jp/1150/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/hoshiki/ippan/",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/heikin/"
    ]
  },
  {
    "id": "sciencetokyo-dent",
    "univ": "東京科学大学",
    "univShort": "科学大",
    "faculty": "歯学部 歯学科",
    "category": "歯",
    "isMedical": false,
    "quotaLabel": "一般選抜 前期日程",
    "quota": 33,
    "quotaNote": "",
    "hensachi": 60,
    "kyoteRate": 74,
    "bairitsu": 3.9,
    "bairitsuYear": 2026,
    "totalMax": 540,
    "kyoteMax": 180,
    "nijiMax": 360,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200 理200(2科目) 外200 情報100（計1000→180換算）",
    "kyoteNote": "1000点満点を180点に圧縮",
    "nijiBreakdown": "数120・理120(2科目)・外120 ＋面接",
    "nijiNote": "面接あり（配点なし）。国語なし",
    "results": [
      {
        "year": 2026,
        "min": 271.56,
        "avg": 297.49
      },
      {
        "year": 2025,
        "min": 310.36,
        "avg": 331.29
      }
    ],
    "suitedFor": [
      "数・理・英の3教科で勝負したい人",
      "国語の2次試験を避けたい人",
      "面接で歯科への志望を語れる人"
    ],
    "footnotes": [
      "共通テスト1000点を180点に換算し、2次360点と合わせて540点満点",
      "第1段階選抜: 河合塾掲載では約4倍",
      "面接は配点なし（河合塾・ベネッセ掲載）",
      "合格最低点・平均点は540点満点ベース（2026年度は河合塾、2025年度は河合塾・ベネッセ掲載）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1150/general/border_rate",
      "https://search.keinet.ne.jp/1150/general/exam_subject",
      "https://search.keinet.ne.jp/1150/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/hoshiki/ippan/",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/heikin/"
    ]
  },
  {
    "id": "sciencetokyo-envsoc",
    "univ": "東京科学大学",
    "univShort": "科学大",
    "faculty": "環境・社会理工学院",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学院別募集（前期・理工学系）",
    "quota": 80,
    "quotaNote": "入学後1年目は学院単位で学び、2年目に系へ所属（2027年度募集人員は河合塾・ベネッセ掲載）",
    "hensachi": 65,
    "kyoteRate": 80,
    "bairitsu": 3.1,
    "bairitsuYear": 2026,
    "totalMax": 750,
    "kyoteMax": 0,
    "nijiMax": 750,
    "kyoteBreakdown": "国 地歴公民(1) 数(IA・IIBC) 理(2科目) 外 情報（第1段階選抜のみに使用）",
    "kyoteNote": "共通テストは第1段階選抜のみに利用（合否判定の得点には含まない）",
    "nijiBreakdown": "数300・理300(物理150・化学150)・外150",
    "nijiNote": "国語なし。小論文・面接なし",
    "results": [
      {
        "year": 2026,
        "min": 378,
        "avg": null
      },
      {
        "year": 2025,
        "min": 438,
        "avg": null
      }
    ],
    "suitedFor": [
      "数学300点で勝負したい人",
      "物理・化学の記述が得意な人",
      "建築・土木・環境に関心がある人"
    ],
    "footnotes": [
      "共通テストは第1段階選抜のみに利用し、合否は2次750点で判定（kyoteMax=0）",
      "第1段階選抜: 河合塾掲載では約3.5倍",
      "合格最低点は2次750点満点ベース（河合塾・ベネッセ掲載）。合格者平均点は掲載なし",
      "倍率は2026年度の実質倍率（受験者278÷合格者91、河合塾掲載）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1150/general/border_rate",
      "https://search.keinet.ne.jp/1150/general/exam_subject",
      "https://search.keinet.ne.jp/1150/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/hoshiki/ippan/",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/heikin/"
    ]
  },
  {
    "id": "sciencetokyo-nurs",
    "univ": "東京科学大学",
    "univShort": "科学大",
    "faculty": "医学部 保健衛生学科 看護学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "保健衛生学科 看護学専攻",
    "quota": 35,
    "quotaNote": "2027年度募集人員（河合塾・ベネッセ掲載）",
    "hensachi": 55,
    "kyoteRate": 72,
    "bairitsu": 1.4,
    "bairitsuYear": 2026,
    "totalMax": 860,
    "kyoteMax": 560,
    "nijiMax": 300,
    "kyoteBreakdown": "国200 数200 理100(基礎2科目または発展2科目) 外200(R150・L50) 情報100 地歴・公民100(1科目)（計900→560換算）",
    "kyoteNote": "900点満点を560点に換算",
    "nijiBreakdown": "英120・小論文180(小論文・総合問題)・面接",
    "nijiNote": "2次は英語と小論文・面接あり（面接は配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 564.18,
        "avg": 613.93
      },
      {
        "year": 2025,
        "min": 624.6,
        "avg": 666.89
      }
    ],
    "suitedFor": [
      "共テで安定して得点できる人",
      "小論文・総合問題が得意な人",
      "面接で看護への志望を語れる人"
    ],
    "footnotes": [
      "合格最低点・平均点は860点満点ベース（河合塾掲載、2025年度はベネッセ掲載値とも一致）",
      "倍率は2026年度の実質倍率（受験者52÷合格者38、河合塾掲載）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1150/general/border_rate",
      "https://search.keinet.ne.jp/1150/general/exam_subject",
      "https://search.keinet.ne.jp/1150/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/hoshiki/ippan/",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/heikin/"
    ]
  },
  {
    "id": "sciencetokyo-lab",
    "univ": "東京科学大学",
    "univShort": "科学大",
    "faculty": "医学部 保健衛生学科 検査技術学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "保健衛生学科 検査技術学専攻",
    "quota": 20,
    "quotaNote": "2027年度募集人員（河合塾・ベネッセ掲載）",
    "hensachi": 55,
    "kyoteRate": 73,
    "bairitsu": 1.9,
    "bairitsuYear": 2026,
    "totalMax": 1080,
    "kyoteMax": 720,
    "nijiMax": 360,
    "kyoteBreakdown": "国200 数200 理200(2科目) 外200(R150・L50) 情報100 地歴・公民100(1科目)（計1000→720換算）",
    "kyoteNote": "1000点満点を720点に換算",
    "nijiBreakdown": "数120・理120(物・化・生から2科目)・英120・面接",
    "nijiNote": "2次国語なし・面接あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 641.04,
        "avg": 682.6
      },
      {
        "year": 2025,
        "min": 693.16,
        "avg": 731.41
      }
    ],
    "suitedFor": [
      "共テで安定して得点できる人",
      "数・理・英を均等に得点できる人",
      "臨床検査・医療技術に関心がある人"
    ],
    "footnotes": [
      "合格最低点・平均点は1080点満点ベース（河合塾掲載、2025年度はベネッセ掲載値とも一致）",
      "倍率は2026年度の実質倍率（受験者43÷合格者23、河合塾掲載）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1150/general/border_rate",
      "https://search.keinet.ne.jp/1150/general/exam_subject",
      "https://search.keinet.ne.jp/1150/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/hoshiki/ippan/",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/heikin/"
    ]
  },
  {
    "id": "sciencetokyo-oral-hyg",
    "univ": "東京科学大学",
    "univShort": "科学大",
    "faculty": "歯学部 口腔保健学科 口腔保健衛生学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "口腔保健学科 口腔保健衛生学専攻",
    "quota": 18,
    "quotaNote": "2027年度募集人員（河合塾・ベネッセ掲載）",
    "hensachi": 50,
    "kyoteRate": 66,
    "bairitsu": 2.2,
    "bairitsuYear": 2026,
    "totalMax": 930,
    "kyoteMax": 630,
    "nijiMax": 300,
    "kyoteBreakdown": "国200 数200 理100(基礎2科目または発展2科目) 外200(R150・L50) 情報100 地歴・公民100(1科目)（計900→630換算）",
    "kyoteNote": "900点満点を630点に換算",
    "nijiBreakdown": "英120・小論文180(小論文・総合問題)・面接",
    "nijiNote": "2次は英語と小論文・面接あり（面接は配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 586.2,
        "avg": 617.02
      },
      {
        "year": 2025,
        "min": 606.3,
        "avg": 643.76
      }
    ],
    "suitedFor": [
      "共テの比重が高い入試で戦いたい人",
      "小論文・総合問題が得意な人",
      "歯科衛生・口腔ケアに関心がある人"
    ],
    "footnotes": [
      "合格最低点・平均点は930点満点ベース（河合塾掲載、2025年度はベネッセ掲載値とも一致）",
      "倍率は2026年度の実質倍率（受験者54÷合格者25、河合塾掲載）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1150/general/border_rate",
      "https://search.keinet.ne.jp/1150/general/exam_subject",
      "https://search.keinet.ne.jp/1150/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/hoshiki/ippan/",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/heikin/"
    ]
  },
  {
    "id": "sciencetokyo-oral-eng",
    "univ": "東京科学大学",
    "univShort": "科学大",
    "faculty": "歯学部 口腔保健学科 口腔保健工学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "口腔保健学科 口腔保健工学専攻",
    "quota": 8,
    "quotaNote": "2027年度募集人員（河合塾・ベネッセ掲載）",
    "hensachi": 50,
    "kyoteRate": 62,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 1080,
    "kyoteMax": 720,
    "nijiMax": 360,
    "kyoteBreakdown": "国200 数200 理200(2科目) 外200(R150・L50) 情報100 地歴・公民100(1科目)（計1000→720換算）",
    "kyoteNote": "1000点満点を720点に換算",
    "nijiBreakdown": "英120・小論文120(小論文・総合問題)・面接120",
    "nijiNote": "2次は英語・小論文・面接（面接に配点あり）",
    "results": [],
    "suitedFor": [
      "共テの比重が高い入試で戦いたい人",
      "面接（120点）でアピールできる人",
      "歯科技工・ものづくりに関心がある人"
    ],
    "footnotes": [
      "2027年度は1080点満点（河合塾・ベネッセ掲載）。2025・2026年度は940点満点（共テ640＋個別300）で配点が異なるため、合格最低点・平均点は表示していない（参考：2026年度 最低617.80・平均652.07／940点、河合塾掲載）",
      "倍率は2026年度の実質倍率（受験者18÷合格者9、河合塾掲載）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "none"
    },
    "sources": [
      "https://search.keinet.ne.jp/1150/general/border_rate",
      "https://search.keinet.ne.jp/1150/general/exam_subject",
      "https://search.keinet.ne.jp/1150/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/hoshiki/ippan/",
      "https://manabi.benesse.ne.jp/daigaku/school/1165/nyushi/heikin/"
    ]
  },
  {
    "id": "hitotsubashi-com",
    "univ": "一橋大学",
    "univShort": "一橋",
    "faculty": "商学部",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "一般選抜 前期日程",
    "quota": 238,
    "quotaNote": "河合塾掲載の2027年度募集人員（外国学校出身者選抜分の扱いは要項で確認）",
    "hensachi": 65,
    "kyoteRate": 83,
    "bairitsu": 3.1,
    "bairitsuYear": 2026,
    "totalMax": 1000,
    "kyoteMax": 300,
    "nijiMax": 700,
    "kyoteBreakdown": "国50 地歴公民50(2科目) 数50 理50 外50 情報50（計300）",
    "kyoteNote": "共テは300点満点（素点ベース）",
    "nijiBreakdown": "国110・数230・地歴125・外235",
    "nijiNote": "国語記述あり。小論文・面接なし",
    "results": [
      {
        "year": 2026,
        "min": 585,
        "avg": null
      },
      {
        "year": 2025,
        "min": 554,
        "avg": null
      }
    ],
    "suitedFor": [
      "数学230点で差をつけられる文系",
      "英語の長文・英作文が得意な人",
      "共テ6教科を均等に取れる人"
    ],
    "footnotes": [
      "第1段階選抜: 共通テストの成績で募集人員の約3倍（河合塾・大学要項）",
      "合格最低点は河合塾Kei-Net掲載の総合点（共通テスト＋2次、1000点満点）。合格者平均点は掲載なし"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1165/general/border_rate",
      "https://search.keinet.ne.jp/1165/general/exam_subject",
      "https://search.keinet.ne.jp/1165/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0330/subject/?facultyID=005",
      "https://passnavi.obunsha.co.jp/univ/0330/bairitsu/"
    ]
  },
  {
    "id": "hitotsubashi-econ",
    "univ": "一橋大学",
    "univShort": "一橋",
    "faculty": "経済学部",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "一般選抜 前期日程",
    "quota": 180,
    "quotaNote": "河合塾掲載の2027年度募集人員（外国学校出身者選抜分の扱いは要項で確認）",
    "hensachi": 65,
    "kyoteRate": 83,
    "bairitsu": 4.2,
    "bairitsuYear": 2026,
    "totalMax": 1000,
    "kyoteMax": 210,
    "nijiMax": 790,
    "kyoteBreakdown": "国35 地歴公民35(2科目) 数35 理35 外35 情報35（計210）",
    "kyoteNote": "共テは210点満点（素点ベース）",
    "nijiBreakdown": "国110・数260・地歴160・外260",
    "nijiNote": "国語記述あり。数学・英語の配点が大きい",
    "results": [
      {
        "year": 2026,
        "min": 569,
        "avg": null
      },
      {
        "year": 2025,
        "min": 529,
        "avg": null
      }
    ],
    "suitedFor": [
      "数学260点で勝負できる文系",
      "英語でも高得点を狙える人",
      "共テより2次の記述が得意な人"
    ],
    "footnotes": [
      "第1段階選抜: 共通テストの成績で募集人員の約3倍（河合塾・大学要項）",
      "合格最低点は河合塾Kei-Net掲載の総合点（共通テスト＋2次、1000点満点）。合格者平均点は掲載なし"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1165/general/border_rate",
      "https://search.keinet.ne.jp/1165/general/exam_subject",
      "https://search.keinet.ne.jp/1165/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0330/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0330/bairitsu/"
    ]
  },
  {
    "id": "hitotsubashi-law",
    "univ": "一橋大学",
    "univShort": "一橋",
    "faculty": "法学部",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "一般選抜 前期日程",
    "quota": 144,
    "quotaNote": "河合塾掲載の2027年度募集人員（外国学校出身者選抜分の扱いは要項で確認）",
    "hensachi": 65,
    "kyoteRate": 83,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 1000,
    "kyoteMax": 250,
    "nijiMax": 750,
    "kyoteBreakdown": "国40 地歴公民50(2科目) 数50 理40 外40 情報30（計250）",
    "kyoteNote": "共テは250点満点（素点ベース）",
    "nijiBreakdown": "国120・数180・地歴170・外280",
    "nijiNote": "国語記述あり。英語の配点が最大",
    "results": [
      {
        "year": 2026,
        "min": 582,
        "avg": null
      },
      {
        "year": 2025,
        "min": 567,
        "avg": null
      }
    ],
    "suitedFor": [
      "英語280点を武器にできる人",
      "地歴の論述で得点できる人",
      "数学も一定点を取れる文系"
    ],
    "footnotes": [
      "第1段階選抜: 共通テストの成績で募集人員の約3倍（河合塾・大学要項）",
      "合格最低点は河合塾Kei-Net掲載の総合点（共通テスト＋2次、1000点満点）。合格者平均点は掲載なし"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1165/general/border_rate",
      "https://search.keinet.ne.jp/1165/general/exam_subject",
      "https://search.keinet.ne.jp/1165/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0330/subject/?facultyID=015",
      "https://passnavi.obunsha.co.jp/univ/0330/bairitsu/"
    ]
  },
  {
    "id": "hitotsubashi-soc",
    "univ": "一橋大学",
    "univShort": "一橋",
    "faculty": "社会学部",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "一般選抜 前期日程",
    "quota": 205,
    "quotaNote": "河合塾掲載の2027年度募集人員（外国学校出身者選抜分の扱いは要項で確認）",
    "hensachi": 67.5,
    "kyoteRate": 85,
    "bairitsu": 3.6,
    "bairitsuYear": 2026,
    "totalMax": 1000,
    "kyoteMax": 180,
    "nijiMax": 820,
    "kyoteBreakdown": "国20 地歴公民20(2科目) 数20 理90 外20 情報10（計180）",
    "kyoteNote": "共テは180点満点（素点ベース）",
    "nijiBreakdown": "国180・数130・地歴230・外280",
    "nijiNote": "国語記述あり。地歴・英語の配点が大きい",
    "results": [
      {
        "year": 2026,
        "min": 585,
        "avg": null
      },
      {
        "year": 2025,
        "min": 563,
        "avg": null
      }
    ],
    "suitedFor": [
      "地歴230点の論述で勝負できる人",
      "国語・英語の記述が得意な人",
      "2次8割超の配点で逆転したい人"
    ],
    "footnotes": [
      "第1段階選抜: 共通テストの成績で募集人員の約3倍（河合塾・大学要項）",
      "共テの理科90点は河合塾・パスナビの2つの掲載で一致しているが、科目別配点は要項原本で要確認",
      "合格最低点は河合塾Kei-Net掲載の総合点（共通テスト＋2次、1000点満点）。合格者平均点は掲載なし"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1165/general/border_rate",
      "https://search.keinet.ne.jp/1165/general/exam_subject",
      "https://search.keinet.ne.jp/1165/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0330/subject/?facultyID=020",
      "https://passnavi.obunsha.co.jp/univ/0330/bairitsu/"
    ]
  },
  {
    "id": "hitotsubashi-sds",
    "univ": "一橋大学",
    "univShort": "一橋",
    "faculty": "ソーシャル・データサイエンス学部",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "一般選抜 前期日程",
    "quota": 30,
    "quotaNote": "河合塾掲載の2027年度募集人員（外国学校出身者選抜分の扱いは要項で確認）",
    "hensachi": 67.5,
    "kyoteRate": 85,
    "bairitsu": 3.4,
    "bairitsuYear": 2026,
    "totalMax": 1000,
    "kyoteMax": 250,
    "nijiMax": 750,
    "kyoteBreakdown": "国40 数40 外40 情報40 ＋地歴・公民・理科から3科目 各30（計250）",
    "kyoteNote": "共テは250点満点（素点ベース）",
    "nijiBreakdown": "国100・数330・外230・総合問題90",
    "nijiNote": "国語記述あり。数学330点＋総合問題",
    "results": [
      {
        "year": 2026,
        "min": 601,
        "avg": null
      },
      {
        "year": 2025,
        "min": 603,
        "avg": null
      }
    ],
    "suitedFor": [
      "数学330点で勝負したい人",
      "データ分析・社会課題に関心がある人",
      "共テ情報Ⅰも得点源にできる人"
    ],
    "footnotes": [
      "第1段階選抜: 共通テストの成績で募集人員の約3倍（河合塾・大学要項）",
      "共テの地歴・公民・理科は選択により配点が変わる（30〜60点、河合塾・パスナビ掲載）。要項で要確認",
      "合格最低点は河合塾Kei-Net掲載の総合点（共通テスト＋2次、1000点満点）。合格者平均点は掲載なし"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1165/general/border_rate",
      "https://search.keinet.ne.jp/1165/general/exam_subject",
      "https://search.keinet.ne.jp/1165/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0330/subject/?facultyID=025",
      "https://passnavi.obunsha.co.jp/univ/0330/bairitsu/"
    ]
  },
  {
    "id": "kobe-ihs-global",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "国際人間科学部 グローバル文化学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "グローバル文化学科",
    "quota": 95,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 800,
    "kyoteMax": 400,
    "nijiMax": 400,
    "kyoteBreakdown": "国70 数60 理45(基礎2科目または発展1科目) 外70(L14) 情報45 地歴・公民110(2科目)",
    "kyoteNote": "合計400点",
    "nijiBreakdown": "国160・数80・英160",
    "nijiNote": "2次国語あり・英語と国語の比重大",
    "results": [
      {
        "year": 2026,
        "min": 524.08,
        "avg": 550.249
      },
      {
        "year": 2025,
        "min": 541.4,
        "avg": 563.5
      }
    ],
    "suitedFor": [
      "2次の英語・国語で稼げる人",
      "共テと2次を半々で戦いたい人",
      "異文化・言語に関心がある人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "倍率は2026年度 志願者数265÷募集人員95（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-ihs-dev",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "国際人間科学部 発達コミュニティ学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "発達コミュニティ学科",
    "quota": 54,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 79,
    "bairitsu": 4,
    "bairitsuYear": 2026,
    "totalMax": 850,
    "kyoteMax": 425,
    "nijiMax": 425,
    "kyoteBreakdown": "国100 数75 外75(L15) 情報25 地歴・公民・理科から3科目150",
    "kyoteNote": "合計425点",
    "nijiBreakdown": "英185・数80・国160または理160（国語・理科から1教科選択）",
    "nijiNote": "2次は国語か理科を選択・英語の比重大",
    "results": [
      {
        "year": 2026,
        "min": 564.048,
        "avg": 585.855
      },
      {
        "year": 2025,
        "min": 583,
        "avg": 605.8
      }
    ],
    "suitedFor": [
      "2次英語（185点）で稼げる人",
      "国語か理科の得意な方で勝負する人",
      "共テと2次を半々で戦いたい人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "2次は国語と理科から1教科を選択（国語選択時は国語記述あり）",
      "倍率は2026年度 志願者数216÷募集人員54（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-ihs-env-bun",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "国際人間科学部 環境共生学科（文科系）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "環境共生学科 文科系受験",
    "quota": 23,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 75,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 1000,
    "kyoteMax": 500,
    "nijiMax": 500,
    "kyoteBreakdown": "国100 数115 理50(基礎2科目) 外100(L20) 情報25 地歴・公民110(2科目)",
    "kyoteNote": "合計500点",
    "nijiBreakdown": "英225・数110・国165",
    "nijiNote": "2次国語あり・英語の比重大",
    "results": [
      {
        "year": 2026,
        "min": 652.1,
        "avg": 681.255
      },
      {
        "year": 2025,
        "min": 665.8,
        "avg": 690.9
      }
    ],
    "suitedFor": [
      "2次英語（225点）で稼げる人",
      "文系だが数学も得点できる人",
      "環境問題に文系視点で迫りたい人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "環境共生学科は文科系・理科系で別々に募集（合格者成績も別集計）",
      "倍率は2026年度 志願者数68÷募集人員23（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-ihs-env-ri",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "国際人間科学部 環境共生学科（理科系）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "環境共生学科 理科系受験",
    "quota": 30,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 57.5,
    "kyoteRate": 76,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 1100,
    "kyoteMax": 500,
    "nijiMax": 600,
    "kyoteBreakdown": "国100 数115 理100(2科目) 外100(L20) 情報25 地歴・公民60(1科目)",
    "kyoteNote": "合計500点",
    "nijiBreakdown": "英220・数160・理220",
    "nijiNote": "2次国語なし・英語と理科の比重大",
    "results": [
      {
        "year": 2026,
        "min": 658.42,
        "avg": 716.558
      },
      {
        "year": 2025,
        "min": 725.8,
        "avg": 765.6
      }
    ],
    "suitedFor": [
      "2次の英語・理科で稼げる人",
      "2次比率が高い入試で逆転したい人",
      "環境問題に理系視点で迫りたい人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "環境共生学科は文科系・理科系で別々に募集（合格者成績も別集計）",
      "倍率は2026年度 志願者数64÷募集人員30（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-ihs-child",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "国際人間科学部 子ども教育学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "子ども教育学科",
    "quota": 39,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 850,
    "kyoteMax": 425,
    "nijiMax": 425,
    "kyoteBreakdown": "国100 数75 外75(L15) 情報25 地歴・公民・理科から3科目150",
    "kyoteNote": "合計425点",
    "nijiBreakdown": "英185・数80・国160または理160（国語・理科から1教科選択）",
    "nijiNote": "2次は国語か理科を選択・英語の比重大",
    "results": [
      {
        "year": 2026,
        "min": 554.443,
        "avg": 591.701
      },
      {
        "year": 2025,
        "min": 566.2,
        "avg": 598.7
      }
    ],
    "suitedFor": [
      "2次英語（185点）で稼げる人",
      "国語か理科の得意な方で勝負する人",
      "教育・子どもの発達に関心がある人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "2次は国語と理科から1教科を選択（国語選択時は国語記述あり）",
      "2026年度の行と学科の対応は大学PDFの掲載順から判断",
      "倍率は2026年度 志願者数97÷募集人員39（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-econ-math",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "経済学部 経済学科（数学選抜）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "経済学科 数学選抜",
    "quota": 30,
    "quotaNote": "2027年度募集人員（河合塾掲載）",
    "hensachi": 62.5,
    "kyoteRate": 78,
    "bairitsu": 0.9,
    "bairitsuYear": 2026,
    "totalMax": 900,
    "kyoteMax": 450,
    "nijiMax": 450,
    "kyoteBreakdown": "国100 数100 外100(L20) 情報50 地歴・公民・理科から3科目 計100（組合せにより配分が変わる）",
    "kyoteNote": "合計450点",
    "nijiBreakdown": "数450",
    "nijiNote": "2次は数学のみ（450点）",
    "results": [
      {
        "year": 2026,
        "min": 679.5,
        "avg": 707.699
      },
      {
        "year": 2025,
        "min": 740.9,
        "avg": 775.8
      }
    ],
    "suitedFor": [
      "2次数学だけで勝負したい人",
      "数学の記述力に自信がある人",
      "経済学を数理的に学びたい人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "経済学部は数学選抜・英数選抜・総合選抜の3区分から1つを選んで出願",
      "英数選抜は数学選抜、総合選抜は数学・英数選抜の判定も同時に行う（河合塾掲載）",
      "志願者が募集人員を下回る年でも、総合選抜受験者も判定対象のため倍率は低く見える点に注意",
      "倍率は2026年度 志願者数27÷募集人員30（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-econ-engmath",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "経済学部 経済学科（英数選抜）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "経済学科 英数選抜",
    "quota": 30,
    "quotaNote": "2027年度募集人員（河合塾掲載）",
    "hensachi": 62.5,
    "kyoteRate": 78,
    "bairitsu": 0.6,
    "bairitsuYear": 2026,
    "totalMax": 900,
    "kyoteMax": 450,
    "nijiMax": 450,
    "kyoteBreakdown": "国100 数100 外100(L20) 情報50 地歴・公民・理科から3科目 計100（組合せにより配分が変わる）",
    "kyoteNote": "合計450点",
    "nijiBreakdown": "英225・数225",
    "nijiNote": "2次国語なし・英数の2教科",
    "results": [
      {
        "year": 2026,
        "min": 636.85,
        "avg": 649.536
      },
      {
        "year": 2025,
        "min": 686.9,
        "avg": 698.4
      }
    ],
    "suitedFor": [
      "2次英語・数学で稼げる人",
      "国語の2次試験を避けたい人",
      "英数バランス型の文系"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "経済学部は数学選抜・英数選抜・総合選抜の3区分から1つを選んで出願",
      "英数選抜は数学選抜、総合選抜は数学・英数選抜の判定も同時に行う（河合塾掲載）",
      "志願者が募集人員を下回る年でも、総合選抜受験者も判定対象のため倍率は低く見える点に注意",
      "倍率は2026年度 志願者数18÷募集人員30（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-econ-sogo",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "経済学部 経済学科（総合選抜）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "経済学科 総合選抜",
    "quota": 160,
    "quotaNote": "2027年度募集人員（河合塾掲載）",
    "hensachi": 62.5,
    "kyoteRate": 78,
    "bairitsu": 3.3,
    "bairitsuYear": 2026,
    "totalMax": 900,
    "kyoteMax": 450,
    "nijiMax": 450,
    "kyoteBreakdown": "国100 数100 外100(L20) 情報50 地歴・公民・理科から3科目 計100（組合せにより配分が変わる）",
    "kyoteNote": "合計450点",
    "nijiBreakdown": "国150・数150・英150",
    "nijiNote": "2次国語あり・3教科均等",
    "results": [
      {
        "year": 2026,
        "min": 575.85,
        "avg": 596.584
      },
      {
        "year": 2025,
        "min": 610.8,
        "avg": 633.1
      }
    ],
    "suitedFor": [
      "英数国を均等に得点できる人",
      "国語記述も得点源にできる人",
      "共テと2次を半々で戦いたい人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "経済学部は数学選抜・英数選抜・総合選抜の3区分から1つを選んで出願",
      "英数選抜は数学選抜、総合選抜は数学・英数選抜の判定も同時に行う（河合塾掲載）",
      "倍率は2026年度 志願者数531÷募集人員160（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-business",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "経営学部 経営学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "経営学科",
    "quota": 220,
    "quotaNote": "2027年度募集人員（河合塾掲載）",
    "hensachi": 62.5,
    "kyoteRate": 80,
    "bairitsu": 4,
    "bairitsuYear": 2026,
    "totalMax": 775,
    "kyoteMax": 400,
    "nijiMax": 375,
    "kyoteBreakdown": "国75 数75 理50 外75(R60・L15) 情報25 地歴・公民100(2科目)",
    "kyoteNote": "合計400点",
    "nijiBreakdown": "国125・数125・英125",
    "nijiNote": "2次国語あり・3教科均等",
    "results": [
      {
        "year": 2026,
        "min": 515.091,
        "avg": 527.192
      }
    ],
    "suitedFor": [
      "英数国を均等に得点できる人",
      "共テ高得点で先に枠を取りたい人",
      "経営・会計に関心がある人"
    ],
    "footnotes": [
      "募集人員の約30%は共テ高得点者、約30%は個別高得点者を優先して選抜し、残りを総合点で選抜",
      "2026年度の値は大学PDFの775点満点の行（総合点での選抜区分と判断）。同PDFの共テ優先区分は950点満点換算で最低799.2、個別優先区分は375点満点で最低216.333",
      "2025年度は総合点の最低点・平均点が非公表（ベネッセ掲載は共テ換算950点満点で最低809.9・平均827.6）",
      "倍率は2026年度 志願者数885÷募集人員220（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "unverified"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-sci-math",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "理学部 数学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "数学科",
    "quota": 21,
    "quotaNote": "2027年度募集人員（河合塾掲載）",
    "hensachi": 57.5,
    "kyoteRate": 78,
    "bairitsu": 3.6,
    "bairitsuYear": 2026,
    "totalMax": 815,
    "kyoteMax": 360,
    "nijiMax": 455,
    "kyoteBreakdown": "国125 数60 理50(発展2科目) 外75(L15) 情報10 地歴・公民40(1科目)",
    "kyoteNote": "合計360点",
    "nijiBreakdown": "数180・理150(2科目)・英125",
    "nijiNote": "2次国語なし・数学の比重大",
    "results": [
      {
        "year": 2026,
        "min": 509.325,
        "avg": 535.003
      },
      {
        "year": 2025,
        "min": 545,
        "avg": 590.5
      }
    ],
    "suitedFor": [
      "2次数学（180点）で稼げる人",
      "共テ国語（125点）も得点できる人",
      "純粋数学を深く学びたい人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "倍率は2026年度 志願者数76÷募集人員21（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-sci-chem",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "理学部 化学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "化学科",
    "quota": 24,
    "quotaNote": "2027年度募集人員（河合塾掲載）",
    "hensachi": 60,
    "kyoteRate": 76,
    "bairitsu": 3.1,
    "bairitsuYear": 2026,
    "totalMax": 850,
    "kyoteMax": 425,
    "nijiMax": 425,
    "kyoteBreakdown": "国115 数50 理100(化学必須・2科目) 外75(L15) 情報10 地歴・公民75(1科目)",
    "kyoteNote": "合計425点",
    "nijiBreakdown": "数150・理150(2科目)・英125",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": 556.55,
        "avg": 579.618
      },
      {
        "year": 2025,
        "min": 578,
        "avg": 609.8
      }
    ],
    "suitedFor": [
      "2次の数学・理科で稼げる人",
      "化学が得意な人",
      "共テと2次を半々で戦いたい人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "倍率は2026年度 志願者数75÷募集人員24（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-sci-bio",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "理学部 生物学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "生物学科",
    "quota": 18,
    "quotaNote": "2027年度募集人員（河合塾掲載）",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 4.3,
    "bairitsuYear": 2026,
    "totalMax": 875,
    "kyoteMax": 450,
    "nijiMax": 425,
    "kyoteBreakdown": "国125 数50 理100(発展2科目) 外75(L15) 情報25 地歴・公民75(1科目)",
    "kyoteNote": "合計450点",
    "nijiBreakdown": "数150・理150(2科目)・英125",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": 594.875,
        "avg": 622.189
      },
      {
        "year": 2025,
        "min": 580.7,
        "avg": 608.9
      }
    ],
    "suitedFor": [
      "共テ国語（125点）も得点できる人",
      "2次の理科で稼げる人",
      "生命現象を基礎から学びたい人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "2026年度の行と学科の対応は大学PDFの掲載順から判断",
      "倍率は2026年度 志願者数77÷募集人員18（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-sci-planet",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "理学部 惑星学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "惑星学科",
    "quota": 25,
    "quotaNote": "2027年度募集人員（河合塾掲載）",
    "hensachi": 57.5,
    "kyoteRate": 76,
    "bairitsu": 3.9,
    "bairitsuYear": 2026,
    "totalMax": 875,
    "kyoteMax": 450,
    "nijiMax": 425,
    "kyoteBreakdown": "国125 数50 理100(発展2科目) 外75(L15) 情報25 地歴・公民75(1科目)",
    "kyoteNote": "合計450点",
    "nijiBreakdown": "数150・理150(2科目)・英125",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": 547.575,
        "avg": 575.219
      },
      {
        "year": 2025,
        "min": 569.1,
        "avg": 599.6
      }
    ],
    "suitedFor": [
      "共テ国語（125点）も得点できる人",
      "2次の理科で稼げる人",
      "地球・惑星科学に関心がある人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "2026年度の行と学科の対応は大学PDFの掲載順から判断",
      "倍率は2026年度 志願者数98÷募集人員25（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-eng-arch",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "工学部 建築学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "建築学科",
    "quota": 74,
    "quotaNote": "2027年度募集人員（河合塾掲載）",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 3.5,
    "bairitsuYear": 2026,
    "totalMax": 1000,
    "kyoteMax": 450,
    "nijiMax": 550,
    "kyoteBreakdown": "国150 数50 理50 外50(L10) 情報50 地歴・公民100(1科目)",
    "kyoteNote": "合計450点",
    "nijiBreakdown": "数200・理200(物理必須・2科目)・英150",
    "nijiNote": "2次国語なし・共テ国語150点",
    "results": [
      {
        "year": 2026,
        "min": 628.683,
        "avg": 667.54
      },
      {
        "year": 2025,
        "min": 688,
        "avg": 729.1
      }
    ],
    "suitedFor": [
      "共テ国語・地歴も得点できる人",
      "2次の数学・理科で稼げる人",
      "建築・デザインに関心がある人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "理科は物理必須（共テ・2次の指定は要項で確認）",
      "倍率は2026年度 志願者数249÷募集人員72（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-eng-civil",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "工学部 市民工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "市民工学科",
    "quota": 47,
    "quotaNote": "2027年度募集人員（河合塾掲載）",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 3.4,
    "bairitsuYear": 2026,
    "totalMax": 1000,
    "kyoteMax": 350,
    "nijiMax": 650,
    "kyoteBreakdown": "国100 数50 理50(発展2科目) 外50(L10) 情報50 地歴・公民50(1科目)",
    "kyoteNote": "合計350点",
    "nijiBreakdown": "数300・理200(2科目)・英150",
    "nijiNote": "2次国語なし・数学の比重大",
    "results": [
      {
        "year": 2026,
        "min": 567.583,
        "avg": 608.977
      },
      {
        "year": 2025,
        "min": 648.8,
        "avg": 689.8
      }
    ],
    "suitedFor": [
      "2次数学（300点）で稼げる人",
      "2次比率65%で逆転を狙う人",
      "社会インフラ・防災に関心がある人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "倍率は2026年度 志願者数162÷募集人員47（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-eng-mech",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "工学部 機械工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "機械工学科",
    "quota": 70,
    "quotaNote": "2027年度募集人員（河合塾掲載）",
    "hensachi": 57.5,
    "kyoteRate": 77,
    "bairitsu": 3.8,
    "bairitsuYear": 2026,
    "totalMax": 1000,
    "kyoteMax": 350,
    "nijiMax": 650,
    "kyoteBreakdown": "国100 数50 理50(発展2科目) 外50(L10) 情報50 地歴・公民50(1科目)",
    "kyoteNote": "合計350点",
    "nijiBreakdown": "数300・理200(2科目)・英150",
    "nijiNote": "2次国語なし・数学の比重大",
    "results": [
      {
        "year": 2026,
        "min": 595.766,
        "avg": 632.553
      },
      {
        "year": 2025,
        "min": 641.1,
        "avg": 692.9
      }
    ],
    "suitedFor": [
      "2次数学（300点）で稼げる人",
      "2次比率65%で逆転を狙う人",
      "ものづくり・機械に関心がある人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "倍率は2026年度 志願者数256÷募集人員68（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-eng-chem",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "工学部 応用化学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "応用化学科",
    "quota": 73,
    "quotaNote": "2027年度募集人員（河合塾掲載）",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 3.4,
    "bairitsuYear": 2026,
    "totalMax": 1000,
    "kyoteMax": 350,
    "nijiMax": 650,
    "kyoteBreakdown": "国100 数50 理50(発展2科目) 外50(L10) 情報50 地歴・公民50(1科目)",
    "kyoteNote": "合計350点",
    "nijiBreakdown": "数300・理200(2科目)・英150",
    "nijiNote": "2次国語なし・数学の比重大",
    "results": [
      {
        "year": 2026,
        "min": 593.283,
        "avg": 628.189
      },
      {
        "year": 2025,
        "min": 640.8,
        "avg": 687.8
      }
    ],
    "suitedFor": [
      "2次数学（300点）で稼げる人",
      "2次比率65%で逆転を狙う人",
      "化学・材料に関心がある人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "倍率は2026年度 志願者数239÷募集人員70（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-med-mde",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "医学部 医療創成工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "医療創成工学科",
    "quota": 25,
    "quotaNote": "2027年度募集人員（ベネッセ掲載）",
    "hensachi": 60,
    "kyoteRate": 75,
    "bairitsu": 3.6,
    "bairitsuYear": 2026,
    "totalMax": 860,
    "kyoteMax": 380,
    "nijiMax": 480,
    "kyoteBreakdown": "【総合型】国80 数80 理80(2科目) 外80(L16) 情報20 地歴・公民40(1科目)",
    "kyoteNote": "合計380点",
    "nijiBreakdown": "【総合型】数160・理160(2科目)・英160・面接",
    "nijiNote": "2次国語なし・面接あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 518.866,
        "avg": 546.553
      },
      {
        "year": 2025,
        "min": 568.5,
        "avg": 590.1
      }
    ],
    "suitedFor": [
      "数・理・英を均等に得点できる人",
      "医療×工学に関心がある人",
      "面接で志望を語れる人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "総合型（共テ380＋個別480）と理数型（共テ280＋個別580：国80 数40 理40 外40 情報40 地歴・公民40／数240・理240・英100）の高い方の合計点で判定。本エントリは総合型の配点で計算",
      "面接の結果、適性に大きく欠けると判断された場合は筆記の得点に関わらず不合格",
      "倍率は2026年度 志願者数89÷募集人員25（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/i/index.html"
    ]
  },
  {
    "id": "kobe-hs-nurs",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "医学部 保健学科 看護学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "保健学科 看護学専攻",
    "quota": 63,
    "quotaNote": "2027年度募集人員（ベネッセ掲載）",
    "hensachi": 55,
    "kyoteRate": 68,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 820,
    "kyoteMax": 470,
    "nijiMax": 350,
    "kyoteBreakdown": "国100 数100 外100(L20) 情報20 地歴・公民・理科から3科目150",
    "kyoteNote": "合計470点",
    "nijiBreakdown": "数100(数Ⅲなし)・理100(1科目)・英150・面接",
    "nijiNote": "2次国語なし・英語の比重大・面接あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 457.2,
        "avg": 498.2
      },
      {
        "year": 2025,
        "min": 485,
        "avg": 519.5
      }
    ],
    "suitedFor": [
      "共テで安定して得点できる人",
      "2次英語（150点）で稼げる人",
      "面接で看護への志望を語れる人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "面接の結果、適性に大きく欠けると判断された場合は筆記の得点に関わらず不合格",
      "倍率は2026年度 志願者数126÷募集人員63（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/i/index.html"
    ]
  },
  {
    "id": "kobe-hs-lab",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "医学部 保健学科 検査技術科学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "保健学科 検査技術科学専攻",
    "quota": 28,
    "quotaNote": "2027年度募集人員（ベネッセ掲載）",
    "hensachi": 52.5,
    "kyoteRate": 71,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 820,
    "kyoteMax": 470,
    "nijiMax": 350,
    "kyoteBreakdown": "国100 数100 理100(2科目) 外100(L20) 情報20 地歴・公民50(1科目)",
    "kyoteNote": "合計470点",
    "nijiBreakdown": "数100(数Ⅲ含む)・理100(1科目)・英150",
    "nijiNote": "2次国語なし・英語の比重大",
    "results": [
      {
        "year": 2026,
        "min": 505.733,
        "avg": 527.23
      },
      {
        "year": 2025,
        "min": 521.7,
        "avg": 545.6
      }
    ],
    "suitedFor": [
      "共テで安定して得点できる人",
      "2次英語（150点）で稼げる人",
      "臨床検査・医療技術に関心がある人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "面接の有無はベネッセ掲載に記載なし（要項で確認）",
      "倍率は2026年度 志願者数69÷募集人員28（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/i/index.html"
    ]
  },
  {
    "id": "kobe-hs-pt",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "医学部 保健学科 理学療法学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "保健学科 理学療法学専攻",
    "quota": 15,
    "quotaNote": "2027年度募集人員（ベネッセ掲載）",
    "hensachi": 55,
    "kyoteRate": 73,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 820,
    "kyoteMax": 470,
    "nijiMax": 350,
    "kyoteBreakdown": "国100 数100 理100(2科目) 外100(L20) 情報20 地歴・公民50(1科目)",
    "kyoteNote": "合計470点",
    "nijiBreakdown": "数100(数Ⅲなし)・理100(1科目)・英150",
    "nijiNote": "2次国語なし・英語の比重大",
    "results": [
      {
        "year": 2026,
        "min": 529.5,
        "avg": 548.778
      },
      {
        "year": 2025,
        "min": 555.6,
        "avg": 593.1
      }
    ],
    "suitedFor": [
      "共テで安定して得点できる人",
      "2次英語（150点）で稼げる人",
      "リハビリ・運動機能に関心がある人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "面接の有無はベネッセ掲載に記載なし（要項で確認）",
      "倍率は2026年度 志願者数27÷募集人員15（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/i/index.html"
    ]
  },
  {
    "id": "kobe-hs-ot",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "医学部 保健学科 作業療法学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "保健学科 作業療法学専攻",
    "quota": 15,
    "quotaNote": "2027年度募集人員（ベネッセ掲載）",
    "hensachi": 57.5,
    "kyoteRate": 68,
    "bairitsu": 4,
    "bairitsuYear": 2026,
    "totalMax": 820,
    "kyoteMax": 470,
    "nijiMax": 350,
    "kyoteBreakdown": "国100 数100 理100(2科目) 外100(L20) 情報20 地歴・公民50(1科目)",
    "kyoteNote": "合計470点",
    "nijiBreakdown": "数100(数Ⅲなし)・理100(1科目)・英150",
    "nijiNote": "2次国語なし・英語の比重大",
    "results": [
      {
        "year": 2026,
        "min": 491.466,
        "avg": 516.003
      },
      {
        "year": 2025,
        "min": 502.4,
        "avg": 535.5
      }
    ],
    "suitedFor": [
      "共テで安定して得点できる人",
      "2次英語（150点）で稼げる人",
      "生活支援のリハビリに関心がある人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "面接の有無はベネッセ掲載に記載なし（要項で確認）",
      "倍率は2026年度 志願者数60÷募集人員15（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/i/index.html"
    ]
  },
  {
    "id": "kobe-agr-env-eng",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "農学部 食料環境システム学科 生産環境工学コース",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "食料環境システム学科 生産環境工学コース",
    "quota": 20,
    "quotaNote": "2027年度募集人員（河合塾掲載）",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 1.7,
    "bairitsuYear": 2026,
    "totalMax": 900,
    "kyoteMax": 450,
    "nijiMax": 450,
    "kyoteBreakdown": "国150 数50 理100(発展2科目) 外50(L10) 情報50 地歴・公民50(1科目)",
    "kyoteNote": "合計450点",
    "nijiBreakdown": "数150・理150(2科目)・英150",
    "nijiNote": "2次国語なし・共テ国語150点",
    "results": [
      {
        "year": 2026,
        "min": 576.45,
        "avg": 607.952
      },
      {
        "year": 2025,
        "min": 603.2,
        "avg": 627
      }
    ],
    "suitedFor": [
      "共テ国語（150点）も得点できる人",
      "数・理・英を均等に得点できる人",
      "農業土木・環境工学に関心がある人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "倍率は2026年度 志願者数33÷募集人員20（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-agr-econ",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "農学部 食料環境システム学科 食料環境経済学コース",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "食料環境システム学科 食料環境経済学コース",
    "quota": 6,
    "quotaNote": "2027年度募集人員（河合塾掲載）",
    "hensachi": 57.5,
    "kyoteRate": 76,
    "bairitsu": 3.7,
    "bairitsuYear": 2026,
    "totalMax": 900,
    "kyoteMax": 450,
    "nijiMax": 450,
    "kyoteBreakdown": "国150 数50 理100(発展2科目) 外50(L10) 情報50 地歴・公民50(1科目)",
    "kyoteNote": "合計450点",
    "nijiBreakdown": "数150・理150(2科目)・英150",
    "nijiNote": "2次国語なし・共テ国語150点",
    "results": [],
    "suitedFor": [
      "共テ国語（150点）も得点できる人",
      "数・理・英を均等に得点できる人",
      "食料・農業を経済から考えたい人"
    ],
    "footnotes": [
      "合格者が少人数のため2025・2026年度とも合格最低点・平均点は非公表",
      "倍率は2026年度 志願者数22÷募集人員6（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "none"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-agr-animal",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "農学部 資源生命科学科 応用動物学コース",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "資源生命科学科 応用動物学コース",
    "quota": 19,
    "quotaNote": "2027年度募集人員（河合塾掲載）",
    "hensachi": 57.5,
    "kyoteRate": 76,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 900,
    "kyoteMax": 450,
    "nijiMax": 450,
    "kyoteBreakdown": "国150 数50 理100(発展2科目) 外50(L10) 情報50 地歴・公民50(1科目)",
    "kyoteNote": "合計450点",
    "nijiBreakdown": "数150・理150(2科目)・英150",
    "nijiNote": "2次国語なし・共テ国語150点",
    "results": [
      {
        "year": 2026,
        "min": 587.7,
        "avg": 614.209
      },
      {
        "year": 2025,
        "min": 614.8,
        "avg": 632.7
      }
    ],
    "suitedFor": [
      "共テ国語（150点）も得点できる人",
      "2次の理科で稼げる人",
      "動物の生命科学に関心がある人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "倍率は2026年度 志願者数50÷募集人員19（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-agr-plant",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "農学部 資源生命科学科 応用植物学コース",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "資源生命科学科 応用植物学コース",
    "quota": 21,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 55,
    "kyoteRate": 78,
    "bairitsu": 1.3,
    "bairitsuYear": 2026,
    "totalMax": 900,
    "kyoteMax": 450,
    "nijiMax": 450,
    "kyoteBreakdown": "国150 数50 理100(発展2科目) 外50(L10) 情報50 地歴・公民50(1科目)",
    "kyoteNote": "合計450点",
    "nijiBreakdown": "数150・理150(2科目)・英150",
    "nijiNote": "2次国語なし・共テ国語150点",
    "results": [
      {
        "year": 2026,
        "min": 575.7,
        "avg": 602.095
      },
      {
        "year": 2025,
        "min": 604.1,
        "avg": 635.8
      }
    ],
    "suitedFor": [
      "共テ国語（150点）も得点できる人",
      "共テで高得点を取れる人",
      "植物・作物科学に関心がある人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "倍率は2026年度 志願者数28÷募集人員21（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-agr-biochem",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "農学部 生命機能科学科 応用生命化学コース",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "生命機能科学科 応用生命化学コース",
    "quota": 29,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 77,
    "bairitsu": 3.1,
    "bairitsuYear": 2026,
    "totalMax": 900,
    "kyoteMax": 450,
    "nijiMax": 450,
    "kyoteBreakdown": "国150 数50 理100(発展2科目) 外50(L10) 情報50 地歴・公民50(1科目)",
    "kyoteNote": "合計450点",
    "nijiBreakdown": "数150・理150(2科目)・英150",
    "nijiNote": "2次国語なし・共テ国語150点",
    "results": [
      {
        "year": 2026,
        "min": 608.35,
        "avg": 632.824
      },
      {
        "year": 2025,
        "min": 640.1,
        "avg": 673.8
      }
    ],
    "suitedFor": [
      "共テ国語（150点）も得点できる人",
      "2次の化学・生物で稼げる人",
      "食品・生命化学に関心がある人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "倍率は2026年度 志願者数91÷募集人員29（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-agr-biofunc",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "農学部 生命機能科学科 応用機能生物学コース",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "生命機能科学科 応用機能生物学コース",
    "quota": 21,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 76,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 900,
    "kyoteMax": 450,
    "nijiMax": 450,
    "kyoteBreakdown": "国150 数50 理100(発展2科目) 外50(L10) 情報50 地歴・公民50(1科目)",
    "kyoteNote": "合計450点",
    "nijiBreakdown": "数150・理150(2科目)・英150",
    "nijiNote": "2次国語なし・共テ国語150点",
    "results": [
      {
        "year": 2026,
        "min": 575.05,
        "avg": 591.14
      },
      {
        "year": 2025,
        "min": 604.6,
        "avg": 625.6
      }
    ],
    "suitedFor": [
      "共テ国語（150点）も得点できる人",
      "2次の理科で稼げる人",
      "微生物・バイオ技術に関心がある人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "倍率は2026年度 志願者数44÷募集人員21（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-marine-ri",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "海洋政策科学部 海洋政策科学科（理系科目重視型）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "海洋政策科学科 理系科目重視型",
    "quota": 115,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 55,
    "kyoteRate": 71,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 1050,
    "kyoteMax": 550,
    "nijiMax": 500,
    "kyoteBreakdown": "国125 数100 理100(2科目) 外100(L20) 情報50 地歴・公民75(1科目)",
    "kyoteNote": "合計550点",
    "nijiBreakdown": "数150・理200(物理必須・2科目)・英150",
    "nijiNote": "2次国語なし・理科の比重大",
    "results": [
      {
        "year": 2026,
        "min": 603.65,
        "avg": 645.939
      },
      {
        "year": 2025,
        "min": 634.7,
        "avg": 684.4
      }
    ],
    "suitedFor": [
      "2次理科（200点）で稼げる人",
      "物理が得意な人",
      "海事・海洋技術に関心がある人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "2026年度の行と区分の対応は大学PDFの掲載順から判断（2025年度ベネッセ掲載の大小関係とも整合）",
      "倍率は2026年度 志願者数308÷募集人員115（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-marine-bun",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "海洋政策科学部 海洋政策科学科（文系科目重視型）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "海洋政策科学科 文系科目重視型",
    "quota": 30,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 1050,
    "kyoteMax": 550,
    "nijiMax": 500,
    "kyoteBreakdown": "国100 数100 理100(基礎2科目または発展1科目) 外100(L20) 情報50 地歴・公民100(2科目)",
    "kyoteNote": "合計550点",
    "nijiBreakdown": "国150・数150・英200",
    "nijiNote": "2次国語あり・英語の比重大",
    "results": [
      {
        "year": 2026,
        "min": 655.5,
        "avg": 700.008
      },
      {
        "year": 2025,
        "min": 676.7,
        "avg": 705.9
      }
    ],
    "suitedFor": [
      "2次英語（200点）で稼げる人",
      "文系だが数学も得点できる人",
      "海洋政策・国際物流に関心がある人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）、2025年度はベネッセ掲載値（小数1桁）",
      "2026年度の行と区分の対応は大学PDFの掲載順から判断（2025年度ベネッセ掲載の大小関係とも整合）",
      "倍率は2026年度 志願者数89÷募集人員30（パスナビ掲載の人数から算出）",
      "第1段階選抜の予告あり（河合塾掲載 4.5倍。基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1310/general/border_rate",
      "https://search.keinet.ne.jp/1310/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=010",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-lit",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "文学部 人文学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "人文学科",
    "quota": 77,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 62.5,
    "kyoteRate": 79,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 800,
    "kyoteMax": 450,
    "nijiMax": 350,
    "kyoteBreakdown": "国100 数65 理65 外100(L20) 情報20 地歴・公民100(2科目)",
    "kyoteNote": "合計450点（共テ比率56%）",
    "nijiBreakdown": "国150・数75・英125",
    "nijiNote": "2次国語（記述）あり・数学あり",
    "results": [
      {
        "year": 2026,
        "min": 549.2,
        "avg": 576.126
      },
      {
        "year": 2025,
        "min": 567.7,
        "avg": 589.9
      }
    ],
    "suitedFor": [
      "国語の記述が得意な人",
      "共テで安定して高得点を取れる人",
      "文系数学も最低限対応できる人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）",
      "2025年度の値はベネッセ掲載値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=005",
      "https://passnavi.obunsha.co.jp/univ/0620/border/",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-law",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "法学部 法律学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "法律学科",
    "quota": 117,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 62.5,
    "kyoteRate": 80,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 850,
    "kyoteMax": 475,
    "nijiMax": 375,
    "kyoteBreakdown": "国100 数75 理50 外100(L20) 情報50 地歴・公民100(2科目)",
    "kyoteNote": "合計475点（共テ比率56%）",
    "nijiBreakdown": "国150・数75・英150",
    "nijiNote": "2次国語（記述）あり",
    "results": [
      {
        "year": 2026,
        "min": 584.05,
        "avg": 607.803
      },
      {
        "year": 2025,
        "min": 598.2,
        "avg": 621.9
      }
    ],
    "suitedFor": [
      "共テ重視の配点で勝負したい人",
      "国語・英語の記述が得意な人",
      "数学は守り切れればよい人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）",
      "2025年度の値はベネッセ掲載値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=015",
      "https://passnavi.obunsha.co.jp/univ/0620/border/",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-sci-phys",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "理学部 物理学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "物理学科",
    "quota": 25,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 57.5,
    "kyoteRate": 78,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 855,
    "kyoteMax": 430,
    "nijiMax": 425,
    "kyoteBreakdown": "国75 数100 理100(物理必須＋1) 外100(L20) 情報5 地歴・公民50",
    "kyoteNote": "合計430点（共テ:2次 ほぼ1:1）",
    "nijiBreakdown": "数150・理150・英125",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": 556.45,
        "avg": 588.132
      },
      {
        "year": 2025,
        "min": 577.6,
        "avg": 622.4
      }
    ],
    "suitedFor": [
      "共テと2次を同程度に取れる人",
      "物理・数学が好きな人",
      "少人数の学科で学びたい人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）",
      "2025年度の値はベネッセ掲載値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=015",
      "https://passnavi.obunsha.co.jp/univ/0620/border/",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-med",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "医学部 医学科",
    "category": "医",
    "isMedical": true,
    "quotaLabel": "医学科",
    "quota": 93,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 67.5,
    "kyoteRate": 86,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 860,
    "kyoteMax": 380,
    "nijiMax": 480,
    "kyoteBreakdown": "国80 数80 理80(2科目) 外80(L16) 情報20 地歴・公民40",
    "kyoteNote": "合計380点",
    "nijiBreakdown": "数160・理160(2科目)・英160・面接",
    "nijiNote": "2次国語なし・面接あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 656.173,
        "avg": 688.031
      },
      {
        "year": 2025,
        "min": 687,
        "avg": 717.6
      }
    ],
    "suitedFor": [
      "共テ・2次ともに高水準で揃う人",
      "数・理・英を均等に得点できる人",
      "面接で適性を示せる人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）",
      "2025年度の値はベネッセ掲載値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "面接の結果、医師・医学研究者の適性に大きく欠けると判断された場合は筆記の得点に関わらず不合格"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=040",
      "https://passnavi.obunsha.co.jp/univ/0620/border/",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-eng-ee",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "工学部 電気電子工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "電気電子工学科",
    "quota": 60,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 57.5,
    "kyoteRate": 76,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 1000,
    "kyoteMax": 350,
    "nijiMax": 650,
    "kyoteBreakdown": "国100 数50 理50(物・化) 外50(L10) 情報50 地歴・公民50",
    "kyoteNote": "合計350点",
    "nijiBreakdown": "数300・理200・英150",
    "nijiNote": "2次国語なし・数学の比重大",
    "results": [
      {
        "year": 2026,
        "min": 579.633,
        "avg": 619.719
      },
      {
        "year": 2025,
        "min": 658.8,
        "avg": 698.6
      }
    ],
    "suitedFor": [
      "2次数学（300点）で稼げる人",
      "2次比率65%で逆転を狙う人",
      "電気・電子分野に興味がある人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）",
      "2025年度の値はベネッセ掲載値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=045",
      "https://passnavi.obunsha.co.jp/univ/0620/border/",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "kobe-si",
    "univ": "神戸大学",
    "univShort": "神大",
    "faculty": "システム情報学部 システム情報学科",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "システム情報学科",
    "quota": 110,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 4,
    "bairitsuYear": 2026,
    "totalMax": 1000,
    "kyoteMax": 300,
    "nijiMax": 700,
    "kyoteBreakdown": "国50 数50 理50(物・化) 外50(L10) 情報50 地歴・公民50",
    "kyoteNote": "合計300点（共テ比率30%）",
    "nijiBreakdown": "数250・理250・英200",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": 599.533,
        "avg": 649.819
      },
      {
        "year": 2025,
        "min": 646.1,
        "avg": 697.8
      }
    ],
    "suitedFor": [
      "2次比率7割で逆転を狙う人",
      "数学・理科の記述が得意な人",
      "情報系を工学寄りに学びたい人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の合格者成績（総合点）",
      "2025年度の値はベネッセ掲載値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/0620/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/0620/subject/?facultyID=015",
      "https://passnavi.obunsha.co.jp/univ/0620/border/",
      "https://passnavi.obunsha.co.jp/univ/0620/bairitsu/",
      "https://www.office.kobe-u.ac.jp/stdnt-examinavi/wp-content/uploads/2026/04/R8goukakusyaseiseki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1330/nyushi/heikin/"
    ]
  },
  {
    "id": "tsukuba-sogo-ri2",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "総合選抜 理系Ⅱ",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "総合選抜（2年次に学類決定）",
    "quota": 49,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 3.8,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(2科目) 英200(R160・L40) 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数500・理500(物化生地から2)・英500",
    "nijiNote": "理科は2科目自由選択（物理必須ではない）",
    "results": [
      {
        "year": 2026,
        "min": 1568,
        "avg": 1666.7
      },
      {
        "year": 2025,
        "min": 1577,
        "avg": 1677.9
      }
    ],
    "suitedFor": [
      "生物・化学系も視野に入れたい人",
      "英数理を均等に仕上げた人",
      "入学後に専攻を決めたい人"
    ],
    "footnotes": [
      "第1段階選抜: 約5倍（Kei-Net）",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/"
    ]
  },
  {
    "id": "tsukuba-sogo-ri3",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "総合選抜 理系Ⅲ",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "総合選抜（2年次に学類決定）",
    "quota": 84,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 57.5,
    "kyoteRate": 76,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(2科目) 英200(R160・L40) 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数600・理400(物化生地から2)・英500",
    "nijiNote": "数学の配点が最大",
    "results": [
      {
        "year": 2026,
        "min": 1554,
        "avg": 1663.2
      },
      {
        "year": 2025,
        "min": 1547,
        "avg": 1664
      }
    ],
    "suitedFor": [
      "数学で差をつけたい人",
      "理科は2科目自由に選びたい人",
      "入学後に専攻を決めたい人"
    ],
    "footnotes": [
      "第1段階選抜: 約5倍（Kei-Net）",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/"
    ]
  },
  {
    "id": "tsukuba-hum",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "人文・文化学群 人文学類",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学類別",
    "quota": 45,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 62.5,
    "kyoteRate": 79,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 2750,
    "kyoteMax": 950,
    "nijiMax": 1800,
    "kyoteBreakdown": "国200 地歴公民200(2科目) 数200(IA・ⅡBC) 理100(基礎2or発展1) 英200(R160・L40) 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "国600・英600・地歴または公民600(1科目)",
    "nijiNote": "国語記述あり。2次は国英＋地歴公民",
    "results": [
      {
        "year": 2026,
        "min": 1880,
        "avg": 1990.4
      },
      {
        "year": 2025,
        "min": 1793,
        "avg": 1903
      }
    ],
    "suitedFor": [
      "国語・英語の記述が得意な人",
      "地歴公民を2次まで使える人",
      "2次の比重が高い型が合う人"
    ],
    "footnotes": [
      "第1段階選抜: なし（Kei-Net）",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/"
    ]
  },
  {
    "id": "tsukuba-comp",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "人文・文化学群 比較文化学類",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学類別",
    "quota": 35,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 62.5,
    "kyoteRate": 81,
    "bairitsu": 3.4,
    "bairitsuYear": 2026,
    "totalMax": 1830,
    "kyoteMax": 630,
    "nijiMax": 1200,
    "kyoteBreakdown": "国180 地歴公民120(2科目) 数60 理60(基礎2or発展1) 英180(R144・L36) 情報30",
    "kyoteNote": "共テは国英の比重が大きい",
    "nijiBreakdown": "国400・英400・地歴または公民400(1科目)",
    "nijiNote": "国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 1288,
        "avg": 1357
      },
      {
        "year": 2025,
        "min": 1236,
        "avg": 1303.1
      }
    ],
    "suitedFor": [
      "国語・英語が得点源の人",
      "数学の配点を抑えたい文系",
      "地歴公民を2次まで使える人"
    ],
    "footnotes": [
      "第1段階選抜: 約5倍（Kei-Net）",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/"
    ]
  },
  {
    "id": "tsukuba-jpn",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "人文・文化学群 日本語・日本文化学類",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学類別",
    "quota": 10,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 62.5,
    "kyoteRate": 80,
    "bairitsu": 1.3,
    "bairitsuYear": 2026,
    "totalMax": 885,
    "kyoteMax": 285,
    "nijiMax": 600,
    "kyoteBreakdown": "国60 地歴公民60(2科目) 数60 理30(基礎2or発展1) 英60(L12) 情報15",
    "kyoteNote": "合計285点",
    "nijiBreakdown": "国200・英200・地歴200(地理探究・日本史探究・世界史探究から1)",
    "nijiNote": "国語記述あり。2次比率が約68%",
    "results": [
      {
        "year": 2026,
        "min": 396,
        "avg": 539.4
      }
    ],
    "suitedFor": [
      "2次の記述で逆転したい人",
      "国語・英語が得点源の人",
      "日本語・日本文化を学びたい人"
    ],
    "footnotes": [
      "第1段階選抜: なし（Kei-Net）",
      "2025年度前期の合否成績はKei-Netに掲載なし",
      "募集人員が少なく年度による変動が大きい",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/"
    ]
  },
  {
    "id": "tsukuba-intl",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "社会・国際学群 国際総合学類",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学類別",
    "quota": 36,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 62.5,
    "kyoteRate": 80,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 2650,
    "kyoteMax": 1050,
    "nijiMax": 1600,
    "kyoteBreakdown": "国200 地歴公民200(1科目) 数200(IA・ⅡBC) 理200 英200(R160・L40) 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "英800・国/数/理/地歴から1科目800",
    "nijiNote": "2科目型。英語必須＋1科目選択（理科選択も可）",
    "results": [
      {
        "year": 2026,
        "min": 1873,
        "avg": 2017
      },
      {
        "year": 2025,
        "min": 1980,
        "avg": 2072.9
      }
    ],
    "suitedFor": [
      "英語が最大の武器の人",
      "得意な1科目で勝負したい人",
      "文理どちらからも受けたい人"
    ],
    "footnotes": [
      "第1段階選抜: 約5倍（Kei-Net）",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/"
    ]
  },
  {
    "id": "tsukuba-math",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "理工学群 数学類",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学類別",
    "quota": 20,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 57.5,
    "kyoteRate": 76,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(2科目) 英200(R160・L40) 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数500・理500(物理必須＋化生地から1)・英500",
    "nijiNote": "物理必須",
    "results": [
      {
        "year": 2026,
        "min": 1543,
        "avg": 1664.1
      },
      {
        "year": 2025,
        "min": 1654,
        "avg": 1726.9
      }
    ],
    "suitedFor": [
      "数学を専門的に学びたい人",
      "物理も含め英数理を仕上げた人",
      "2次の記述数学が得意な人"
    ],
    "footnotes": [
      "第1段階選抜: 約5倍（Kei-Net）",
      "2026年度募集人員は21（Kei-Net）",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/"
    ]
  },
  {
    "id": "tsukuba-phys",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "理工学群 物理学類",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学類別",
    "quota": 20,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 3.7,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(2科目) 英200(R160・L40) 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数500・理500(物理必須＋化生地から1)・英500",
    "nijiNote": "物理必須",
    "results": [
      {
        "year": 2026,
        "min": 1683,
        "avg": 1814.9
      },
      {
        "year": 2025,
        "min": 1726,
        "avg": 1799.7
      }
    ],
    "suitedFor": [
      "物理が最大の得点源の人",
      "英数理を均等に仕上げた人",
      "基礎物理学を究めたい人"
    ],
    "footnotes": [
      "第1段階選抜: 約10倍（Kei-Net）",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/"
    ]
  },
  {
    "id": "tsukuba-chem",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "理工学群 化学類",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学類別",
    "quota": 23,
    "quotaNote": "2027年度（Kei-Net・大学公表の変更点）",
    "hensachi": 57.5,
    "kyoteRate": 77,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(2科目) 英200(R160・L40) 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数500・理500(化学必須＋物生地から1)・英500",
    "nijiNote": "化学必須",
    "results": [
      {
        "year": 2026,
        "min": 1601,
        "avg": 1749.7
      },
      {
        "year": 2025,
        "min": 1669,
        "avg": 1750.7
      }
    ],
    "suitedFor": [
      "化学が得意な人",
      "英数理を均等に仕上げた人",
      "物理以外の理科で勝負したい人"
    ],
    "footnotes": [
      "第1段階選抜: 約5倍（Kei-Net）",
      "2027年度から前期募集人員18→23、後期日程は廃止（大学公表）",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/",
      "https://ac.tsukuba.ac.jp/wp/wp-content/uploads/2026/08/R9_nyusi_henkouten_202608ide.pdf"
    ]
  },
  {
    "id": "tsukuba-appl",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "理工学群 応用理工学類",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学類別",
    "quota": 49,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 57.5,
    "kyoteRate": 76,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(2科目) 英200(R160・L40) 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数500・理500(物理必須＋化生地から1)・英500",
    "nijiNote": "物理必須",
    "results": [
      {
        "year": 2026,
        "min": 1614,
        "avg": 1722.8
      },
      {
        "year": 2025,
        "min": 1583,
        "avg": 1724.4
      }
    ],
    "suitedFor": [
      "材料・電子・量子系に興味がある人",
      "物理が得意な人",
      "英数理を均等に仕上げた人"
    ],
    "footnotes": [
      "第1段階選抜: 約5倍（Kei-Net）",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/"
    ]
  },
  {
    "id": "tsukuba-sk",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "理工学群 社会工学類",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学類別",
    "quota": 60,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 57.5,
    "kyoteRate": 78,
    "bairitsu": 3.5,
    "bairitsuYear": 2026,
    "totalMax": 2050,
    "kyoteMax": 1050,
    "nijiMax": 1000,
    "kyoteBreakdown": "国200 地歴公民200(1科目) 数200(IA・ⅡBC) 理200(1科目) 英200(R160・L40) 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数500・英500",
    "nijiNote": "2次は数学・英語の2科目（理科なし）",
    "results": [
      {
        "year": 2026,
        "min": 1428,
        "avg": 1495.1
      },
      {
        "year": 2025,
        "min": 1393,
        "avg": 1485.2
      }
    ],
    "suitedFor": [
      "2次で理科を使いたくない人",
      "数学・英語が得点源の人",
      "経営・都市計画に興味がある人"
    ],
    "footnotes": [
      "第1段階選抜: 約5倍（Kei-Net）",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/"
    ]
  },
  {
    "id": "tsukuba-bio",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "生命環境学群 生物学類",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学類別",
    "quota": 18,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 57.5,
    "kyoteRate": 77,
    "bairitsu": 3.2,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 900,
    "nijiMax": 900,
    "kyoteBreakdown": "国190 地歴公民95(1科目) 数190(IA・ⅡBC) 理190(2科目) 英190(R152・L38) 情報45",
    "kyoteNote": "",
    "nijiBreakdown": "数300・理300(物化生地から2)・英300",
    "nijiNote": "共テと2次が1:1",
    "results": [
      {
        "year": 2026,
        "min": 1267,
        "avg": 1345.4
      },
      {
        "year": 2025,
        "min": 1221,
        "avg": 1307.9
      }
    ],
    "suitedFor": [
      "生物学を幅広く学びたい人",
      "共テと2次を均等に戦う人",
      "英数理を均等に仕上げた人"
    ],
    "footnotes": [
      "第1段階選抜: 約5倍（Kei-Net）",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/"
    ]
  },
  {
    "id": "tsukuba-bres",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "生命環境学群 生物資源学類",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学類別",
    "quota": 49,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 57.5,
    "kyoteRate": 78,
    "bairitsu": 2.2,
    "bairitsuYear": 2026,
    "totalMax": 1850,
    "kyoteMax": 950,
    "nijiMax": 900,
    "kyoteBreakdown": "国180 地歴公民180(1科目) 数180(IA・ⅡBC) 理180(発展1科目) 英180(R144・L36) 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数300・英300・理科2科目(各150)または理科1科目150＋地理150",
    "nijiNote": "2次で地理（地理探究）も選択可",
    "results": [
      {
        "year": 2026,
        "min": 1201,
        "avg": 1284.7
      },
      {
        "year": 2025,
        "min": 1240,
        "avg": 1303.9
      }
    ],
    "suitedFor": [
      "農学・食料・環境に興味がある人",
      "地理を2次で使いたい理系",
      "共テの比重が高めの型が合う人"
    ],
    "footnotes": [
      "第1段階選抜: 約5倍（Kei-Net）",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/"
    ]
  },
  {
    "id": "tsukuba-earth",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "生命環境学群 地球学類",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学類別",
    "quota": 21,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 57.5,
    "kyoteRate": 76,
    "bairitsu": 3.5,
    "bairitsuYear": 2026,
    "totalMax": 2050,
    "kyoteMax": 950,
    "nijiMax": 1100,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(2科目) 英200(R160・L40) 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数400・英300・理科2科目(各200)または理科1科目200＋地理200",
    "nijiNote": "2次で地理（地理探究）も選択可",
    "results": [
      {
        "year": 2026,
        "min": 1359,
        "avg": 1456.4
      },
      {
        "year": 2025,
        "min": 1347,
        "avg": 1419.7
      }
    ],
    "suitedFor": [
      "地球科学・地理学に興味がある人",
      "地理を2次で使いたい理系",
      "数学で得点を稼げる人"
    ],
    "footnotes": [
      "第1段階選抜: なし（Kei-Net）",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/"
    ]
  },
  {
    "id": "tsukuba-edu",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "人間学群 教育学類",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学類別",
    "quota": 20,
    "quotaNote": "2027年度（ベネッセ掲載）",
    "hensachi": 65,
    "kyoteRate": 80,
    "bairitsu": 3.2,
    "bairitsuYear": 2026,
    "totalMax": 1060,
    "kyoteMax": 530,
    "nijiMax": 530,
    "kyoteBreakdown": "国100 地歴公民100(1科目) 数100(IA・ⅡBC) 理100(基礎2or発展1) 英100(L20) 情報30",
    "kyoteNote": "共テと2次が1:1",
    "nijiBreakdown": "国・数・英・地歴・公民・理から2科目（各265）",
    "nijiNote": "2科目選択型（選択の詳細は要項で確認）",
    "results": [
      {
        "year": 2026,
        "min": 761,
        "avg": 810.2
      },
      {
        "year": 2025,
        "min": 775,
        "avg": 820
      }
    ],
    "suitedFor": [
      "得意な2科目で勝負したい人",
      "文理どちらからも受けたい人",
      "共テ8割を安定させられる人"
    ],
    "footnotes": [
      "第1段階選抜あり（倍率は要項で確認）",
      "個別は2科目×265点（ベネッセ掲載）。パスナビは「1科目選択・265点」と記載しており表記が一致しないため要確認",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/",
      "https://manabi.benesse.ne.jp/daigaku/school/1100/nyushi/ningen/"
    ]
  },
  {
    "id": "tsukuba-psych",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "人間学群 心理学類",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学類別",
    "quota": 26,
    "quotaNote": "2027年度（ベネッセ掲載）",
    "hensachi": 62.5,
    "kyoteRate": 81,
    "bairitsu": 3.4,
    "bairitsuYear": 2026,
    "totalMax": 1060,
    "kyoteMax": 530,
    "nijiMax": 530,
    "kyoteBreakdown": "国100 地歴公民100(1科目) 数100(IA・ⅡBC) 理100(基礎2or発展1) 英100(L20) 情報30",
    "kyoteNote": "共テと2次が1:1",
    "nijiBreakdown": "国・数・英・地歴・公民・理から2科目（各265）",
    "nijiNote": "2科目選択型（選択の詳細は要項で確認）",
    "results": [
      {
        "year": 2026,
        "min": 780,
        "avg": 816.3
      },
      {
        "year": 2025,
        "min": 785,
        "avg": 826.2
      }
    ],
    "suitedFor": [
      "心理学を専門的に学びたい人",
      "得意な2科目で勝負したい人",
      "共テ8割超を取れる人"
    ],
    "footnotes": [
      "第1段階選抜あり（倍率は要項で確認）",
      "個別は2科目×265点（ベネッセ掲載）。パスナビは「1科目選択・265点」と記載しており表記が一致しないため要確認",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/",
      "https://manabi.benesse.ne.jp/daigaku/school/1100/nyushi/ningen/"
    ]
  },
  {
    "id": "tsukuba-disab",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "人間学群 障害科学類",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学類別",
    "quota": 16,
    "quotaNote": "2027年度（ベネッセ掲載）",
    "hensachi": 62.5,
    "kyoteRate": 77,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 1060,
    "kyoteMax": 530,
    "nijiMax": 530,
    "kyoteBreakdown": "国100 地歴公民100(1科目) 数100(IA・ⅡBC) 理100(基礎2or発展1) 英100(L20) 情報30",
    "kyoteNote": "共テと2次が1:1",
    "nijiBreakdown": "国・数・英・地歴・公民・理から2科目（各265）",
    "nijiNote": "2科目選択型（選択の詳細は要項で確認）",
    "results": [
      {
        "year": 2026,
        "min": 722,
        "avg": 769.5
      },
      {
        "year": 2025,
        "min": 759,
        "avg": 793.8
      }
    ],
    "suitedFor": [
      "障害科学・特別支援に関心ある人",
      "得意な2科目で勝負したい人",
      "文理どちらからも受けたい人"
    ],
    "footnotes": [
      "第1段階選抜あり（倍率は要項で確認）",
      "個別は2科目×265点（ベネッセ掲載）。パスナビは「1科目選択・265点」と記載しており表記が一致しないため要確認",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/",
      "https://manabi.benesse.ne.jp/daigaku/school/1100/nyushi/ningen/"
    ]
  },
  {
    "id": "tsukuba-media",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "情報学群 情報メディア創成学類",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "学類別",
    "quota": 22,
    "quotaNote": "2026年度募集人員（Kei-Net）。2027年度は要項で確認",
    "hensachi": 57.5,
    "kyoteRate": 81,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 1000,
    "nijiMax": 800,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(2科目) 英200(R160・L40) 情報100",
    "kyoteNote": "共テ比率が高い（約56%）",
    "nijiBreakdown": "数400・英400",
    "nijiNote": "2次は数学・英語のみ（理科なし）",
    "results": [
      {
        "year": 2026,
        "min": 1264,
        "avg": 1356.7
      },
      {
        "year": 2025,
        "min": 1299,
        "avg": 1381.8
      }
    ],
    "suitedFor": [
      "共テで高得点を取れる人",
      "2次は数学・英語に絞りたい人",
      "メディア・コンテンツに興味ある人"
    ],
    "footnotes": [
      "第1段階選抜: 倍率は要項で確認",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/"
    ]
  },
  {
    "id": "tsukuba-klis",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "情報学群 知識情報・図書館学類",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "学類別",
    "quota": 16,
    "quotaNote": "2027年度（大学公表の変更点：前期0→16名）",
    "hensachi": 60,
    "kyoteRate": 75,
    "bairitsu": null,
    "bairitsuYear": null,
    "totalMax": 1700,
    "kyoteMax": 1000,
    "nijiMax": 700,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 英200(L40) 情報100 地歴公民・理科から3科目(各100)",
    "kyoteNote": "地歴公民1科目選択時は理科発展2科目",
    "nijiBreakdown": "英300・面接400",
    "nijiNote": "面接の前に600字以内の小作文（面接の参考）",
    "results": [],
    "suitedFor": [
      "共テで高得点を取れる人",
      "面接で志望を語れる人",
      "情報と図書館・知識に関心ある人"
    ],
    "footnotes": [
      "2027年度から前期日程（学類別）を実施、後期日程は廃止（大学公表）",
      "前期の過去の合否成績・倍率はなし",
      "面接・小作文の内容はパスナビ・大学選抜要項による",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "none"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/",
      "https://ac.tsukuba.ac.jp/wp/wp-content/uploads/2026/08/R9_nyusi_henkouten_202608ide.pdf",
      "https://ac.tsukuba.ac.jp/wp/wp-content/uploads/2026/07/R9_senbatu_sec.pdf"
    ]
  },
  {
    "id": "tsukuba-nurs",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "医学群 看護学類",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "学類別",
    "quota": 37,
    "quotaNote": "2026年度募集人員（Kei-Net）。2027年度は要項で確認",
    "hensachi": 57.5,
    "kyoteRate": 70,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 1750,
    "kyoteMax": 950,
    "nijiMax": 800,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 英200(L40) 情報50 地歴公民100・理科100（地歴公民・理科から計3科目）",
    "kyoteNote": "地歴公民1科目選択時は理科発展2科目",
    "nijiBreakdown": "英300・面接300・国語または理科200",
    "nijiNote": "面接あり（配点300）",
    "results": [
      {
        "year": 2026,
        "min": 1122,
        "avg": 1202.8
      },
      {
        "year": 2025,
        "min": 1208,
        "avg": 1287.8
      }
    ],
    "suitedFor": [
      "面接で看護への志望を語れる人",
      "英語が得意な人",
      "国語か理科の得意な方で戦う人"
    ],
    "footnotes": [
      "面接は看護学を志向する動機・適性等を総合判断（大学選抜要項）",
      "第1段階選抜: 倍率は要項で確認",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/",
      "https://ac.tsukuba.ac.jp/wp/wp-content/uploads/2026/07/R9_senbatu_sec.pdf"
    ]
  },
  {
    "id": "tsukuba-medsci",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "医学群 医療科学類",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "学類別",
    "quota": 16,
    "quotaNote": "2026年度募集人員（Kei-Net）。2027年度は要項で確認",
    "hensachi": 57.5,
    "kyoteRate": 73,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 1750,
    "kyoteMax": 950,
    "nijiMax": 800,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(物化生から2) 英200(L40) 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数200・理200(物化生から2)・英200・面接200",
    "nijiNote": "面接あり（配点200）",
    "results": [
      {
        "year": 2026,
        "min": 1189,
        "avg": 1257.6
      },
      {
        "year": 2025,
        "min": 1228,
        "avg": 1281.7
      }
    ],
    "suitedFor": [
      "臨床検査・医療研究に興味ある人",
      "英数理を均等に仕上げた人",
      "面接に対応できる人"
    ],
    "footnotes": [
      "面接は医療を志向する動機・適性等を総合判断（大学選抜要項）",
      "第1段階選抜: 倍率は要項で確認",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/",
      "https://ac.tsukuba.ac.jp/wp/wp-content/uploads/2026/07/R9_senbatu_sec.pdf"
    ]
  },
  {
    "id": "tsukuba-art",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "芸術専門学群",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "専門学群一括",
    "quota": null,
    "quotaNote": "前期募集人員は未確認（要項で確認）",
    "hensachi": null,
    "kyoteRate": 75,
    "bairitsu": 3.3,
    "bairitsuYear": 2026,
    "totalMax": 1460,
    "kyoteMax": 730,
    "nijiMax": 730,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数100(1科目) 理100(基礎2or発展1) 英200(L40) 情報30",
    "kyoteNote": "",
    "nijiBreakdown": "実技730（午前：論述または鉛筆デッサン／午後：論述・デッサン・平面構成・書などから1）",
    "nijiNote": "学科試験なし。実技検査のみ",
    "results": [
      {
        "year": 2026,
        "min": 1071,
        "avg": 1152.9
      },
      {
        "year": 2025,
        "min": 1096,
        "avg": 1172.9
      }
    ],
    "suitedFor": [
      "デッサンや論述の実技に自信がある人",
      "学科の2次試験を避けたい人",
      "美術・デザインを専門に学びたい人"
    ],
    "footnotes": [
      "河合塾のボーダー偏差値は設定なし（共テ得点率のみ）",
      "実技の科目・配点の内訳は大学選抜要項・パスナビで確認",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/",
      "https://ac.tsukuba.ac.jp/wp/wp-content/uploads/2026/07/R9_senbatu_sec.pdf"
    ]
  },
  {
    "id": "tsukuba-pe",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "体育専門学群",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "専門学群一括",
    "quota": 130,
    "quotaNote": "2026年度募集人員（Kei-Net）。2027年度は要項で確認",
    "hensachi": null,
    "kyoteRate": 78,
    "bairitsu": 2.9,
    "bairitsuYear": 2026,
    "totalMax": 1480,
    "kyoteMax": 740,
    "nijiMax": 740,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数100(1科目) 理100(基礎2or発展1) 英200(L40) 情報40",
    "kyoteNote": "",
    "nijiBreakdown": "論述100・実技640（実技①440・実技②200）",
    "nijiNote": "学科試験なし。保健体育理論の論述と実技",
    "results": [
      {
        "year": 2026,
        "min": 1133,
        "avg": 1178.3
      },
      {
        "year": 2025,
        "min": 1144,
        "avg": 1197.7
      }
    ],
    "suitedFor": [
      "競技実績・実技に自信がある人",
      "体育理論の論述に備えられる人",
      "共テで国語・英語を稼げる人"
    ],
    "footnotes": [
      "河合塾のボーダー偏差値は設定なし（共テ得点率のみ）",
      "実技①②は競技種目から選択（大学選抜要項）",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/",
      "https://ac.tsukuba.ac.jp/wp/wp-content/uploads/2026/07/R9_senbatu_sec.pdf"
    ]
  },
  {
    "id": "tsukuba-sogo-bun",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "総合選抜 文系",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "総合選抜（2年次に学類決定）",
    "quota": 125,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "国200 地歴公民200(2科目) 数200(IA・ⅡBC) 理100(1科目) 英200(R160・L40) 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "国500・英500・数または地歴公民500",
    "nijiNote": "国語記述あり。数学と地歴公民から選択",
    "results": [
      {
        "year": 2026,
        "min": 1602,
        "avg": 1721.1
      },
      {
        "year": 2025,
        "min": 1616,
        "avg": 1722.8
      }
    ],
    "suitedFor": [
      "入学後に専攻を決めたい人",
      "数学か地歴を選んで戦いたい人",
      "英語・国語の記述が得意な人"
    ],
    "footnotes": [
      "第1段階選抜: 約5倍（Kei-Net）",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値",
      "倍率は受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/?facultyID=010"
    ]
  },
  {
    "id": "tsukuba-sogo-ri1",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "総合選抜 理系Ⅰ",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "総合選抜（2年次に学類決定）",
    "quota": 145,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 57.5,
    "kyoteRate": 78,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(2科目) 英200(R160・L40) 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数500・理500(物理必須＋化生地から1)・英500",
    "nijiNote": "物理必須",
    "results": [
      {
        "year": 2026,
        "min": 1587,
        "avg": 1695.5
      },
      {
        "year": 2025,
        "min": 1599,
        "avg": 1689.1
      }
    ],
    "suitedFor": [
      "物理が得意で進路を広く残したい人",
      "英数理を均等に仕上げた人",
      "理工・情報系を幅広く検討中の人"
    ],
    "footnotes": [
      "第1段階選抜: 約4倍（Kei-Net）",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値",
      "倍率は受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/?facultyID=010"
    ]
  },
  {
    "id": "tsukuba-social",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "社会・国際学群 社会学類",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学類別",
    "quota": 40,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 65,
    "kyoteRate": 83,
    "bairitsu": 4.4,
    "bairitsuYear": 2026,
    "totalMax": 2550,
    "kyoteMax": 950,
    "nijiMax": 1600,
    "kyoteBreakdown": "国200 地歴公民200(1科目) 数200(1科目) 理100(基礎2or発展1) 英200(R160・L40) 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "英800・国/数/地歴から1科目800",
    "nijiNote": "2科目型。英語の比重が非常に大きい（国語選択も可）",
    "results": [
      {
        "year": 2026,
        "min": 1850,
        "avg": 1973.3
      },
      {
        "year": 2025,
        "min": 1833,
        "avg": 1926.9
      }
    ],
    "suitedFor": [
      "英語が最大の武器の人",
      "得意な1科目で勝負したい人",
      "共テで8割超を取れる人"
    ],
    "footnotes": [
      "第1段階選抜: 約7倍（Kei-Net）",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値",
      "倍率は受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/?facultyID=010"
    ]
  },
  {
    "id": "tsukuba-esys",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "理工学群 工学システム学類",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学類別",
    "quota": 56,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 60,
    "kyoteRate": 77,
    "bairitsu": 3.5,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(2科目) 英200(R160・L40) 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数500・理500(物理必須＋化生地から1)・英500",
    "nijiNote": "物理必須",
    "results": [
      {
        "year": 2026,
        "min": 1664,
        "avg": 1756.3
      },
      {
        "year": 2025,
        "min": 1597,
        "avg": 1733
      }
    ],
    "suitedFor": [
      "機械・エネルギー系に興味がある人",
      "物理が得意な人",
      "英数理を均等に仕上げた人"
    ],
    "footnotes": [
      "第1段階選抜: 約5倍（Kei-Net）",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値",
      "倍率は受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result"
    ]
  },
  {
    "id": "tsukuba-coins",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "情報学群 情報科学類",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "学類別",
    "quota": null,
    "quotaNote": "前期募集人員は未確認（要項で要確認）",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 3.5,
    "bairitsuYear": 2026,
    "totalMax": 2600,
    "kyoteMax": 1000,
    "nijiMax": 1600,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(2科目) 英200(R160・L40) 情報100",
    "kyoteNote": "共テ情報の配点が大きい",
    "nijiBreakdown": "数700・理500(2科目)・英400",
    "nijiNote": "数学の比重が最大",
    "results": [
      {
        "year": 2026,
        "min": 1799,
        "avg": 1890.9
      },
      {
        "year": 2025,
        "min": 1760,
        "avg": 1878.2
      }
    ],
    "suitedFor": [
      "数学が最大の得点源の人",
      "情報科学を専門的に学びたい人",
      "共テ情報Ⅰでも稼げる人"
    ],
    "footnotes": [
      "第1段階選抜: 倍率は要項で要確認",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値",
      "倍率は受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/?facultyID=030"
    ]
  },
  {
    "id": "tsukuba-med",
    "univ": "筑波大学",
    "univShort": "筑波大",
    "faculty": "医学群 医学類（一般枠）",
    "category": "医",
    "isMedical": true,
    "quotaLabel": "一般枠（地域枠は別）",
    "quota": null,
    "quotaNote": "前期一般枠の募集人員は未確認（要項で要確認）",
    "hensachi": 65,
    "kyoteRate": 85,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 2350,
    "kyoteMax": 950,
    "nijiMax": 1400,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(物化生から2) 英200(R160・L40) 情報50",
    "kyoteNote": "理科は発展2科目",
    "nijiBreakdown": "数300・理300(2科目)・英300・適性試験(筆記)300・適性試験(面接)200",
    "nijiNote": "適性試験（筆記・面接）あり",
    "results": [
      {
        "year": 2026,
        "min": 1820,
        "avg": 1881.5
      },
      {
        "year": 2025,
        "min": 1779,
        "avg": 1870.5
      }
    ],
    "suitedFor": [
      "適性試験（筆記・面接）に備えられる人",
      "英数理を均等に仕上げた人",
      "共テ85%以上を安定させられる人"
    ],
    "footnotes": [
      "適性試験(1)筆記300点・適性試験(2)面接200点（パスナビ）",
      "第1段階選抜: 倍率は要項で要確認",
      "共テ情報は25点＋得点×0.75で換算した後、各学類の配点に換算",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "合否成績はKei-Net掲載値",
      "倍率は受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1085/general/border_rate",
      "https://search.keinet.ne.jp/1085/general/exam_subject",
      "https://search.keinet.ne.jp/1085/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0160/subject/?facultyID=035"
    ]
  },
  {
    "id": "ynu-econ-dsep",
    "univ": "横浜国立大学",
    "univShort": "横国大",
    "faculty": "経済学部 経済学科（DSEP）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "DSEP 前期",
    "quota": 10,
    "quotaNote": "Kei-Net・マナビジョン 2027年度（一般/DSEP/LBEEPから1つ選んで出願）",
    "hensachi": 62.5,
    "kyoteRate": 77,
    "bairitsu": 6.3,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 1000,
    "nijiMax": 800,
    "kyoteBreakdown": "英200（R160/L40） 数200 国200 理・地公から3科目300 情報100",
    "kyoteNote": "理2・地公2から3科目（各100）",
    "nijiBreakdown": "英語400・数学400",
    "nijiNote": "自己推薦書の提出あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 1121.2,
        "avg": 1212.77
      },
      {
        "year": 2025,
        "min": 1135.8,
        "avg": 1197.44
      }
    ],
    "suitedFor": [
      "2次の英語と数学が同配点で得意な人",
      "データ分析・英語で経済を学びたい人",
      "少人数プログラムを志向する人"
    ],
    "footnotes": [
      "一般選抜では2段階選抜（足切り）を実施しない（2027年度選抜要項）",
      "合格最低点・平均点・倍率は河合塾Kei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "合格最低点・平均点は経済一般・DSEP・LBEEPの合算区分の値（プログラム別ではない）",
      "募集人員が少なく倍率の年変動が大きい"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1190/nyushi/keizai/index.html"
    ]
  },
  {
    "id": "ynu-econ-lbeep",
    "univ": "横浜国立大学",
    "univShort": "横国大",
    "faculty": "経済学部 経済学科（LBEEP）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "LBEEP 前期",
    "quota": 10,
    "quotaNote": "Kei-Net・マナビジョン 2027年度（一般/DSEP/LBEEPから1つ選んで出願）",
    "hensachi": 62.5,
    "kyoteRate": 77,
    "bairitsu": 4.8,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 1000,
    "nijiMax": 800,
    "kyoteBreakdown": "英200（R160/L40） 数200 国200 理・地公から3科目300 情報100",
    "kyoteNote": "理2・地公2から3科目（各100）",
    "nijiBreakdown": "英語400・数学400",
    "nijiNote": "自己推薦書の提出あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 1121.2,
        "avg": 1212.77
      },
      {
        "year": 2025,
        "min": 1135.8,
        "avg": 1197.44
      }
    ],
    "suitedFor": [
      "2次の英語と数学が同配点で得意な人",
      "英語で経済学を学びたい人",
      "少人数プログラムを志向する人"
    ],
    "footnotes": [
      "一般選抜では2段階選抜（足切り）を実施しない（2027年度選抜要項）",
      "合格最低点・平均点・倍率は河合塾Kei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "合格最低点・平均点は経済一般・DSEP・LBEEPの合算区分の値（プログラム別ではない）",
      "募集人員が少なく倍率の年変動が大きい"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1190/nyushi/keizai/index.html"
    ]
  },
  {
    "id": "ynu-business-dsep",
    "univ": "横浜国立大学",
    "univShort": "横国大",
    "faculty": "経営学部 経営学科（DSEP）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "DSEP 前期",
    "quota": 10,
    "quotaNote": "Kei-Net・マナビジョン 2027年度（一般/DSEPから1つ選んで出願）",
    "hensachi": 65,
    "kyoteRate": 79,
    "bairitsu": 5.3,
    "bairitsuYear": 2026,
    "totalMax": 1350,
    "kyoteMax": 900,
    "nijiMax": 450,
    "kyoteBreakdown": "英200（R160/L40） 数200 国200 理100 地公100 情報100",
    "kyoteNote": "理は基礎2科目または専門1科目",
    "nijiBreakdown": "数学450（必須）",
    "nijiNote": "経営一般と異なり2次は数学指定。自己推薦書の提出あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 860,
        "avg": 984.28
      },
      {
        "year": 2025,
        "min": 859.7,
        "avg": 1010.5
      }
    ],
    "suitedFor": [
      "2次数学1科目で勝負したい人",
      "データサイエンスで経営を学びたい人",
      "共テ6教科で安定して取れる人"
    ],
    "footnotes": [
      "一般選抜では2段階選抜（足切り）を実施しない（2027年度選抜要項）",
      "合格最低点・平均点・倍率は河合塾Kei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "合格最低点・平均点は経営一般・DSEPの合算区分の値"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1190/nyushi/keiei/index.html"
    ]
  },
  {
    "id": "ynu-edu-lcs",
    "univ": "横浜国立大学",
    "univShort": "横国大",
    "faculty": "教育学部 学校教員養成課程 言語・文化・社会系教育コース",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "言語・文化・社会系教育コース 前期",
    "quota": 32,
    "quotaNote": "Kei-Net・マナビジョン 2027年度",
    "hensachi": null,
    "kyoteRate": 75,
    "bairitsu": 1.6,
    "bairitsuYear": 2026,
    "totalMax": 1400,
    "kyoteMax": 1000,
    "nijiMax": 400,
    "kyoteBreakdown": "英200（R160/L40） 数200 国200 地公・理から3科目300（各100） 情報100",
    "kyoteNote": "地公・理から3科目（各100）を選択",
    "nijiBreakdown": "小論文200・面接200",
    "nijiNote": "小論文（英文出題を含むことあり）・面接（調査書・自己推薦書の評価含む）",
    "results": [
      {
        "year": 2026,
        "min": 861.2,
        "avg": 1005.98
      },
      {
        "year": 2025,
        "min": 999.2,
        "avg": 1052.36
      }
    ],
    "suitedFor": [
      "国語・社会・英語の教員を目指す人",
      "小論文で考えを論理的に書ける人",
      "面接で教職への意欲を語れる人"
    ],
    "footnotes": [
      "一般選抜では2段階選抜（足切り）を実施しない（2027年度選抜要項）",
      "合格最低点・平均点・倍率は河合塾Kei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "2次が小論文・面接・実技のため河合塾のボーダー偏差値は設定なし（共テ得点率のみ）",
      "2次比率は約29%で共テ重視"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1190/nyushi/kyouiku/index.html",
      "https://www.ynu.ac.jp/exam/faculty/essential/pdf/senbatsu2027.pdf"
    ]
  },
  {
    "id": "ynu-edu-nls",
    "univ": "横浜国立大学",
    "univShort": "横国大",
    "faculty": "教育学部 学校教員養成課程 自然・生活系教育コース",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "自然・生活系教育コース 前期",
    "quota": 29,
    "quotaNote": "Kei-Net・マナビジョン 2027年度",
    "hensachi": null,
    "kyoteRate": 73,
    "bairitsu": 1.7,
    "bairitsuYear": 2026,
    "totalMax": 1400,
    "kyoteMax": 1000,
    "nijiMax": 400,
    "kyoteBreakdown": "英200（R160/L40） 数200 国200 地公・理から3科目300（各100） 情報100",
    "kyoteNote": "地公・理から3科目（各100）を選択",
    "nijiBreakdown": "小論文200・面接200",
    "nijiNote": "小論文（英文出題を含むことあり）・面接（調査書・自己推薦書の評価含む）",
    "results": [
      {
        "year": 2026,
        "min": 754,
        "avg": 972.97
      },
      {
        "year": 2025,
        "min": 940.6,
        "avg": 1009.03
      }
    ],
    "suitedFor": [
      "数学・理科・技術・家庭の教員志望",
      "共テで理系科目を安定させたい人",
      "小論文・面接の対策ができる人"
    ],
    "footnotes": [
      "一般選抜では2段階選抜（足切り）を実施しない（2027年度選抜要項）",
      "合格最低点・平均点・倍率は河合塾Kei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "2次が小論文・面接・実技のため河合塾のボーダー偏差値は設定なし（共テ得点率のみ）",
      "2次比率は約29%で共テ重視"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1190/nyushi/kyouiku/index.html",
      "https://www.ynu.ac.jp/exam/faculty/essential/pdf/senbatsu2027.pdf"
    ]
  },
  {
    "id": "ynu-edu-music",
    "univ": "横浜国立大学",
    "univShort": "横国大",
    "faculty": "教育学部 学校教員養成課程 芸術・身体・発達支援系教育コース 音楽専門領域",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "音楽専門領域 前期",
    "quota": 7,
    "quotaNote": "Kei-Net・マナビジョン 2027年度",
    "hensachi": null,
    "kyoteRate": 62,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 1400,
    "kyoteMax": 1000,
    "nijiMax": 400,
    "kyoteBreakdown": "英200（R160/L40） 数200 国200 地公・理から3科目300（各100） 情報100",
    "kyoteNote": "地公・理から3科目（各100）を選択",
    "nijiBreakdown": "実技200・面接200",
    "nijiNote": "実技・面接（調査書・自己推薦書の評価含む）",
    "results": [
      {
        "year": 2026,
        "min": 785.6,
        "avg": 947.06
      },
      {
        "year": 2025,
        "min": 880,
        "avg": 968.69
      }
    ],
    "suitedFor": [
      "音楽の実技に自信がある人",
      "音楽科教員を目指す人",
      "共テ6割台から挑戦したい人"
    ],
    "footnotes": [
      "一般選抜では2段階選抜（足切り）を実施しない（2027年度選抜要項）",
      "合格最低点・平均点・倍率は河合塾Kei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "2次が小論文・面接・実技のため河合塾のボーダー偏差値は設定なし（共テ得点率のみ）",
      "2次比率は約29%で共テ重視"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1190/nyushi/kyouiku/index.html",
      "https://www.ynu.ac.jp/exam/faculty/essential/pdf/senbatsu2027.pdf"
    ]
  },
  {
    "id": "ynu-edu-art",
    "univ": "横浜国立大学",
    "univShort": "横国大",
    "faculty": "教育学部 学校教員養成課程 芸術・身体・発達支援系教育コース 美術専門領域",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "美術専門領域 前期",
    "quota": 5,
    "quotaNote": "Kei-Net・マナビジョン 2027年度",
    "hensachi": null,
    "kyoteRate": 68,
    "bairitsu": 1,
    "bairitsuYear": 2026,
    "totalMax": 1400,
    "kyoteMax": 1000,
    "nijiMax": 400,
    "kyoteBreakdown": "英200（R160/L40） 数200 国200 地公・理から3科目300（各100） 情報100",
    "kyoteNote": "地公・理から3科目（各100）を選択",
    "nijiBreakdown": "実技200・面接200",
    "nijiNote": "実技・面接（調査書・自己推薦書の評価含む）",
    "results": [
      {
        "year": 2026,
        "min": 919.6,
        "avg": 994.73
      },
      {
        "year": 2025,
        "min": 972.2,
        "avg": 1020.5
      }
    ],
    "suitedFor": [
      "美術の実技に自信がある人",
      "美術科教員を目指す人",
      "少人数の募集でも挑戦できる人"
    ],
    "footnotes": [
      "一般選抜では2段階選抜（足切り）を実施しない（2027年度選抜要項）",
      "合格最低点・平均点・倍率は河合塾Kei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "2次が小論文・面接・実技のため河合塾のボーダー偏差値は設定なし（共テ得点率のみ）",
      "2次比率は約29%で共テ重視"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1190/nyushi/kyouiku/index.html",
      "https://www.ynu.ac.jp/exam/faculty/essential/pdf/senbatsu2027.pdf"
    ]
  },
  {
    "id": "ynu-edu-pe",
    "univ": "横浜国立大学",
    "univShort": "横国大",
    "faculty": "教育学部 学校教員養成課程 芸術・身体・発達支援系教育コース 保健体育専門領域",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "保健体育専門領域 前期",
    "quota": 7,
    "quotaNote": "Kei-Net・マナビジョン 2027年度",
    "hensachi": null,
    "kyoteRate": 68,
    "bairitsu": 2.3,
    "bairitsuYear": 2026,
    "totalMax": 1400,
    "kyoteMax": 1000,
    "nijiMax": 400,
    "kyoteBreakdown": "英200（R160/L40） 数200 国200 地公・理から3科目300（各100） 情報100",
    "kyoteNote": "地公・理から3科目（各100）を選択",
    "nijiBreakdown": "実技200・面接200",
    "nijiNote": "実技・面接（調査書・自己推薦書の評価含む）",
    "results": [
      {
        "year": 2026,
        "min": 841,
        "avg": 980.08
      },
      {
        "year": 2025,
        "min": 949.4,
        "avg": 993.28
      }
    ],
    "suitedFor": [
      "運動の実技に自信がある人",
      "保健体育科教員を目指す人",
      "共テと実技を両立できる人"
    ],
    "footnotes": [
      "一般選抜では2段階選抜（足切り）を実施しない（2027年度選抜要項）",
      "合格最低点・平均点・倍率は河合塾Kei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "2次が小論文・面接・実技のため河合塾のボーダー偏差値は設定なし（共テ得点率のみ）",
      "2次比率は約29%で共テ重視"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1190/nyushi/kyouiku/index.html",
      "https://www.ynu.ac.jp/exam/faculty/essential/pdf/senbatsu2027.pdf"
    ]
  },
  {
    "id": "ynu-edu-psy",
    "univ": "横浜国立大学",
    "univShort": "横国大",
    "faculty": "教育学部 学校教員養成課程 芸術・身体・発達支援系教育コース 心理学専門領域",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "心理学専門領域 前期",
    "quota": 8,
    "quotaNote": "Kei-Net・マナビジョン 2027年度",
    "hensachi": null,
    "kyoteRate": 71,
    "bairitsu": 3.8,
    "bairitsuYear": 2026,
    "totalMax": 1400,
    "kyoteMax": 1000,
    "nijiMax": 400,
    "kyoteBreakdown": "英200（R160/L40） 数200 国200 地公・理から3科目300（各100） 情報100",
    "kyoteNote": "地公・理から3科目（各100）を選択",
    "nijiBreakdown": "小論文200・面接200",
    "nijiNote": "小論文（英文出題を含むことあり）・面接（調査書・自己推薦書の評価含む）",
    "results": [
      {
        "year": 2026,
        "min": 931.6,
        "avg": 995.46
      },
      {
        "year": 2025,
        "min": 859.4,
        "avg": 942.75
      }
    ],
    "suitedFor": [
      "教育心理学に関心がある人",
      "小論文で考えを書ける人",
      "少人数で高倍率でも挑める人"
    ],
    "footnotes": [
      "一般選抜では2段階選抜（足切り）を実施しない（2027年度選抜要項）",
      "合格最低点・平均点・倍率は河合塾Kei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "2次が小論文・面接・実技のため河合塾のボーダー偏差値は設定なし（共テ得点率のみ）",
      "2次比率は約29%で共テ重視",
      "2025年度は心理学・特別支援教育の最低点が同値（合算公表の可能性あり）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1190/nyushi/kyouiku/index.html",
      "https://www.ynu.ac.jp/exam/faculty/essential/pdf/senbatsu2027.pdf"
    ]
  },
  {
    "id": "ynu-edu-sne",
    "univ": "横浜国立大学",
    "univShort": "横国大",
    "faculty": "教育学部 学校教員養成課程 芸術・身体・発達支援系教育コース 特別支援教育専門領域",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "特別支援教育専門領域 前期",
    "quota": 12,
    "quotaNote": "Kei-Net・マナビジョン 2027年度",
    "hensachi": null,
    "kyoteRate": 69,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 1400,
    "kyoteMax": 1000,
    "nijiMax": 400,
    "kyoteBreakdown": "英200（R160/L40） 数200 国200 地公・理から3科目300（各100） 情報100",
    "kyoteNote": "地公・理から3科目（各100）を選択",
    "nijiBreakdown": "小論文200・面接200",
    "nijiNote": "小論文（英文出題を含むことあり）・面接（調査書・自己推薦書の評価含む）",
    "results": [
      {
        "year": 2026,
        "min": 841,
        "avg": 947.98
      },
      {
        "year": 2025,
        "min": 859.4,
        "avg": 951.1
      }
    ],
    "suitedFor": [
      "特別支援教育の教員志望の人",
      "小論文・面接で意欲を示せる人",
      "共テで幅広く得点できる人"
    ],
    "footnotes": [
      "一般選抜では2段階選抜（足切り）を実施しない（2027年度選抜要項）",
      "合格最低点・平均点・倍率は河合塾Kei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "2次が小論文・面接・実技のため河合塾のボーダー偏差値は設定なし（共テ得点率のみ）",
      "2次比率は約29%で共テ重視",
      "2025年度は心理学・特別支援教育の最低点が同値（合算公表の可能性あり）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1190/nyushi/kyouiku/index.html",
      "https://www.ynu.ac.jp/exam/faculty/essential/pdf/senbatsu2027.pdf"
    ]
  },
  {
    "id": "ynu-urban-social",
    "univ": "横浜国立大学",
    "univShort": "横国大",
    "faculty": "都市科学部 都市社会共生学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "都市社会共生学科 前期",
    "quota": 30,
    "quotaNote": "Kei-Net・マナビジョン 2027年度",
    "hensachi": null,
    "kyoteRate": 76,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 1400,
    "kyoteMax": 900,
    "nijiMax": 500,
    "kyoteBreakdown": "英200（R100/L100） 数200 国200 地公・理・情報から3科目300（各100）",
    "kyoteNote": "地理・日本史・世界史の組合せ不可。英語のR/L比はマナビジョン表記",
    "nijiBreakdown": "小論文500（小論文・総合問題）",
    "nijiNote": "2次は小論文のみ。自己推薦書の提出あり",
    "results": [
      {
        "year": 2026,
        "min": 1005,
        "avg": 1063.79
      },
      {
        "year": 2025,
        "min": 1040,
        "avg": 1087.11
      }
    ],
    "suitedFor": [
      "小論文で論理的に書ける人",
      "都市・社会課題に関心がある人",
      "共テ英数国で得点できる人"
    ],
    "footnotes": [
      "一般選抜では2段階選抜（足切り）を実施しない（2027年度選抜要項）",
      "合格最低点・平均点・倍率は河合塾Kei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "2次が小論文のため河合塾のボーダー偏差値は設定なし",
      "大学要項PDFの共テ配点表は抽出が不鮮明（Kei-Net・マナビジョンの900点で記載）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1190/nyushi/toshikagaku/index.html"
    ]
  },
  {
    "id": "ynu-civil",
    "univ": "横浜国立大学",
    "univShort": "横国大",
    "faculty": "都市科学部 都市基盤学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "都市基盤学科 前期",
    "quota": 18,
    "quotaNote": "Kei-Net・マナビジョン 2027年度",
    "hensachi": 57.5,
    "kyoteRate": 77,
    "bairitsu": 3.1,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1000,
    "nijiMax": 1200,
    "kyoteBreakdown": "英200（R160/L40） 数200 国200 理200（2科目） 地公100 情報100",
    "kyoteNote": "",
    "nijiBreakdown": "英語300・数学450（Ⅰ〜Ⅲ・A〜C）・理科450（物理・化学）",
    "nijiNote": "自己推薦書の提出あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 1445.4,
        "avg": 1512.96
      },
      {
        "year": 2025,
        "min": 1512.4,
        "avg": 1584.35
      }
    ],
    "suitedFor": [
      "2次の数学・物理化学で稼げる人",
      "インフラ・防災に関心がある人",
      "2次比率が高い入試が得意な人"
    ],
    "footnotes": [
      "一般選抜では2段階選抜（足切り）を実施しない（2027年度選抜要項）",
      "合格最低点・平均点・倍率は河合塾Kei-Net掲載の大学公表データ（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1190/nyushi/toshikagaku/index.html"
    ]
  },
  {
    "id": "ynu-envrisk",
    "univ": "横浜国立大学",
    "univShort": "横国大",
    "faculty": "都市科学部 環境リスク共生学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "環境リスク共生学科 前期",
    "quota": 33,
    "quotaNote": "Kei-Net・マナビジョン 2027年度",
    "hensachi": 55,
    "kyoteRate": 73,
    "bairitsu": 2.2,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1450,
    "nijiMax": 750,
    "kyoteBreakdown": "英200（R160/L40） 数200 国200 理650（2科目） 地公100 情報100",
    "kyoteNote": "共テ理科が650点と高配点（Kei-Net・マナビジョン掲載）",
    "nijiBreakdown": "英語300・数学450（Ⅰ〜Ⅲ・A〜C）",
    "nijiNote": "2次に理科なし。自己推薦書の提出あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 1414.3,
        "avg": 1513.8
      },
      {
        "year": 2025,
        "min": 1438.9,
        "avg": 1534.1
      }
    ],
    "suitedFor": [
      "共テ理科で高得点を取れる人",
      "2次は英数2科目で勝負したい人",
      "環境・リスク管理に関心がある人"
    ],
    "footnotes": [
      "一般選抜では2段階選抜（足切り）を実施しない（2027年度選抜要項）",
      "合格最低点・平均点・倍率は河合塾Kei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "共テ1450（理科650）・2次750はKei-Net・マナビジョンの掲載値。大学要項PDFの抽出では共テ配点計1000とも読め、整合しないため要項で要確認"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1190/nyushi/toshikagaku/index.html",
      "https://www.ynu.ac.jp/exam/faculty/essential/pdf/senbatsu2027.pdf"
    ]
  },
  {
    "id": "ynu-material",
    "univ": "横浜国立大学",
    "univShort": "横国大",
    "faculty": "理工学部 機械・材料・海洋系学科（材料工学EP）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "材料工学教育プログラム 前期",
    "quota": 18,
    "quotaNote": "マナビジョン 2027年度",
    "hensachi": 55,
    "kyoteRate": 72,
    "bairitsu": 1.6,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1000,
    "nijiMax": 1200,
    "kyoteBreakdown": "英200（R160/L40） 数200 国200 理200（物・化） 地公100 情報100",
    "kyoteNote": "",
    "nijiBreakdown": "英語300・数学450（Ⅰ〜Ⅲ・A〜C）・理科450（物理・化学）",
    "nijiNote": "自己推薦書の提出あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 1380.8,
        "avg": 1451.85
      },
      {
        "year": 2025,
        "min": 1446,
        "avg": 1500.32
      }
    ],
    "suitedFor": [
      "2次の数学・物理化学で稼げる人",
      "材料・金属などものづくり志向",
      "共テ7割台から狙いたい人"
    ],
    "footnotes": [
      "一般選抜では2段階選抜（足切り）を実施しない（2027年度選抜要項）",
      "合格最低点・平均点・倍率は河合塾Kei-Net掲載の大学公表データ（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1190/nyushi/rikou/index.html"
    ]
  },
  {
    "id": "ynu-ocean",
    "univ": "横浜国立大学",
    "univShort": "横国大",
    "faculty": "理工学部 機械・材料・海洋系学科（海洋空間のシステムデザインEP）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "海洋空間のシステムデザイン教育プログラム 前期",
    "quota": 17,
    "quotaNote": "マナビジョン 2027年度",
    "hensachi": 57.5,
    "kyoteRate": 74,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1000,
    "nijiMax": 1200,
    "kyoteBreakdown": "英200（R160/L40） 数200 国200 理200（物・化） 地公100 情報100",
    "kyoteNote": "",
    "nijiBreakdown": "英語300・数学450（Ⅰ〜Ⅲ・A〜C）・理科450（物理・化学）",
    "nijiNote": "自己推薦書の提出あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 1365.8,
        "avg": 1436.46
      },
      {
        "year": 2025,
        "min": 1477.4,
        "avg": 1549.13
      }
    ],
    "suitedFor": [
      "2次の数学・物理で勝負したい人",
      "船舶・海洋工学に関心がある人",
      "2次比率が高い入試が得意な人"
    ],
    "footnotes": [
      "一般選抜では2段階選抜（足切り）を実施しない（2027年度選抜要項）",
      "合格最低点・平均点・倍率は河合塾Kei-Net掲載の大学公表データ（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1190/nyushi/rikou/index.html"
    ]
  },
  {
    "id": "ynu-chem-bio",
    "univ": "横浜国立大学",
    "univShort": "横国大",
    "faculty": "理工学部 化学・生命系学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "化学・生命系学科 前期",
    "quota": 86,
    "quotaNote": "マナビジョン 2027年度",
    "hensachi": 57.5,
    "kyoteRate": 73,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1000,
    "nijiMax": 1200,
    "kyoteBreakdown": "英200（R160/L40） 数200 国200 理200（物・化・生から2） 地公100 情報100",
    "kyoteNote": "",
    "nijiBreakdown": "英語300・数学450（Ⅰ〜Ⅲ・A〜C）・理科450（物理・化学）",
    "nijiNote": "自己推薦書の提出あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 1371.6,
        "avg": 1469.84
      },
      {
        "year": 2025,
        "min": 1456.2,
        "avg": 1545.67
      }
    ],
    "suitedFor": [
      "化学・生命分野を学びたい人",
      "2次の数学・理科で稼げる人",
      "募集人員が多い学科を狙う人"
    ],
    "footnotes": [
      "一般選抜では2段階選抜（足切り）を実施しない（2027年度選抜要項）",
      "合格最低点・平均点・倍率は河合塾Kei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "共テ理科の選択範囲（物・化・生）はマナビジョン表記。2次理科は物理・化学（大学要項）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1190/nyushi/rikou/index.html"
    ]
  },
  {
    "id": "ynu-math",
    "univ": "横浜国立大学",
    "univShort": "横国大",
    "faculty": "理工学部 数物・電子情報系学科（数理科学EP）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "数理科学教育プログラム 前期",
    "quota": 20,
    "quotaNote": "マナビジョン 2027年度",
    "hensachi": 57.5,
    "kyoteRate": 77,
    "bairitsu": 2.3,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1000,
    "nijiMax": 1200,
    "kyoteBreakdown": "英200（R160/L40） 数200 国200 理200（物・化） 地公100 情報100",
    "kyoteNote": "",
    "nijiBreakdown": "英語300・数学450（Ⅰ〜Ⅲ・A〜C）・理科450（物理・化学）",
    "nijiNote": "自己推薦書の提出あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 1435.4,
        "avg": 1518.22
      },
      {
        "year": 2025,
        "min": 1459,
        "avg": 1529.58
      }
    ],
    "suitedFor": [
      "2次数学450点で勝負したい人",
      "純粋数学・応用数学が好きな人",
      "共テでも8割近く取れる人"
    ],
    "footnotes": [
      "一般選抜では2段階選抜（足切り）を実施しない（2027年度選抜要項）",
      "合格最低点・平均点・倍率は河合塾Kei-Net掲載の大学公表データ（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1190/nyushi/rikou/index.html"
    ]
  },
  {
    "id": "ynu-phys-eng",
    "univ": "横浜国立大学",
    "univShort": "横国大",
    "faculty": "理工学部 数物・電子情報系学科（物理工学EP）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "物理工学教育プログラム 前期",
    "quota": 60,
    "quotaNote": "マナビジョン 2027年度",
    "hensachi": 57.5,
    "kyoteRate": 73,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1000,
    "nijiMax": 1200,
    "kyoteBreakdown": "英200（R160/L40） 数200 国200 理200（物・化） 地公100 情報100",
    "kyoteNote": "",
    "nijiBreakdown": "英語300・数学450（Ⅰ〜Ⅲ・A〜C）・理科450（物理・化学）",
    "nijiNote": "自己推薦書の提出あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 1441.6,
        "avg": 1507.74
      },
      {
        "year": 2025,
        "min": 1440.2,
        "avg": 1524.92
      }
    ],
    "suitedFor": [
      "2次の数学・物理で稼げる人",
      "物理を工学に応用したい人",
      "2次比率が高い入試が得意な人"
    ],
    "footnotes": [
      "一般選抜では2段階選抜（足切り）を実施しない（2027年度選抜要項）",
      "合格最低点・平均点・倍率は河合塾Kei-Net掲載の大学公表データ（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1190/nyushi/rikou/index.html"
    ]
  },
  {
    "id": "ynu-ecs",
    "univ": "横浜国立大学",
    "univShort": "横国大",
    "faculty": "理工学部 数物・電子情報系学科（電子情報システムEP）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "電子情報システム教育プログラム 前期",
    "quota": 60,
    "quotaNote": "マナビジョン 2027年度",
    "hensachi": 57.5,
    "kyoteRate": 76,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1000,
    "nijiMax": 1200,
    "kyoteBreakdown": "英200（R160/L40） 数200 国200 理200（物・化） 地公100 情報100",
    "kyoteNote": "",
    "nijiBreakdown": "英語300・数学450（Ⅰ〜Ⅲ・A〜C）・理科450（物理・化学）",
    "nijiNote": "自己推薦書の提出あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 1438.8,
        "avg": 1513.76
      },
      {
        "year": 2025,
        "min": 1486.8,
        "avg": 1565.57
      }
    ],
    "suitedFor": [
      "電気・電子・通信に関心がある人",
      "2次の数学・物理で勝負したい人",
      "共テ7割後半を取れる人"
    ],
    "footnotes": [
      "一般選抜では2段階選抜（足切り）を実施しない（2027年度選抜要項）",
      "合格最低点・平均点・倍率は河合塾Kei-Net掲載の大学公表データ（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1190/nyushi/rikou/index.html"
    ]
  },
  {
    "id": "ynu-econ",
    "univ": "横浜国立大学",
    "univShort": "横国大",
    "faculty": "経済学部 経済学科（経済一般）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "経済学科 前期（一般プログラム）",
    "quota": 125,
    "quotaNote": "前期は一般/DSEP/LBEEPから1つ選んで出願。定員125は一般プログラム（Kei-Net）",
    "hensachi": 62.5,
    "kyoteRate": 78,
    "bairitsu": 3.6,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 1000,
    "nijiMax": 800,
    "kyoteBreakdown": "英200（R160/L40） 数200 国200 理・地公から3科目300 情報100",
    "kyoteNote": "理2・地公2から3科目（各100）。理科基礎は地公2科目選択者のみ",
    "nijiBreakdown": "英語400・数学400",
    "nijiNote": "自己推薦書の提出あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 1121.2,
        "avg": 1212.77
      },
      {
        "year": 2025,
        "min": 1135.8,
        "avg": 1197.44
      }
    ],
    "suitedFor": [
      "2次の英語と数学が同配点で得意な人",
      "数学も使える文系志望の人",
      "共テで幅広く得点できる人"
    ],
    "footnotes": [
      "一般選抜では2段階選抜（足切り）を実施しない（2027年度選抜要項）",
      "合格最低点・平均点・倍率は河合塾Kei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "合格最低点・平均点は経済一般・DSEP・LBEEPの合算区分の値"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://www.ynu.ac.jp/exam/faculty/essential/pdf/senbatsu2027.pdf"
    ]
  },
  {
    "id": "ynu-business",
    "univ": "横浜国立大学",
    "univShort": "横国大",
    "faculty": "経営学部 経営学科（経営一般）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "経営学科 前期（一般プログラム）",
    "quota": 148,
    "quotaNote": "前期は一般/DSEPから1つ選んで出願（Kei-Net）",
    "hensachi": 65,
    "kyoteRate": 79,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 1350,
    "kyoteMax": 900,
    "nijiMax": 450,
    "kyoteBreakdown": "英200（R160/L40） 数200 国200 理100 地公100 情報100",
    "kyoteNote": "",
    "nijiBreakdown": "英語または数学（1科目選択）450",
    "nijiNote": "英・数から1科目。自己推薦書の提出あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 860,
        "avg": 984.28
      },
      {
        "year": 2025,
        "min": 859.7,
        "avg": 1010.5
      }
    ],
    "suitedFor": [
      "2次は英語か数学の1科目勝負したい人",
      "得意1科目で突き抜けられる人",
      "共テ6教科で安定して取れる人"
    ],
    "footnotes": [
      "一般選抜では2段階選抜（足切り）を実施しない（2027年度選抜要項）",
      "合格最低点・平均点・倍率は河合塾Kei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "合格最低点・平均点は経営一般・DSEPの合算区分の値"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://search.keinet.ne.jp/1170/general/exam_subject"
    ]
  },
  {
    "id": "ynu-arch",
    "univ": "横浜国立大学",
    "univShort": "横国大",
    "faculty": "都市科学部 建築学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "建築学科 前期",
    "quota": 40,
    "quotaNote": "Kei-Net 2027年度入試科目",
    "hensachi": 60,
    "kyoteRate": 81,
    "bairitsu": 3.6,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1000,
    "nijiMax": 1200,
    "kyoteBreakdown": "英200（R160/L40） 数200 国200 理200（2科目） 地公100 情報100",
    "kyoteNote": "",
    "nijiBreakdown": "英語300・数学450・理科450（2科目）",
    "nijiNote": "",
    "results": [
      {
        "year": 2026,
        "min": 1522.4,
        "avg": 1602.48
      },
      {
        "year": 2025,
        "min": 1642.4,
        "avg": 1702.03
      }
    ],
    "suitedFor": [
      "数学・理科の記述で稼げる人",
      "共テ8割超を安定して取れる人",
      "建築・デザインに関心がある人"
    ],
    "footnotes": [
      "一般選抜では2段階選抜（足切り）を実施しない（2027年度選抜要項）",
      "合格最低点・平均点・倍率は河合塾Kei-Net掲載の大学公表データ（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result"
    ]
  },
  {
    "id": "ynu-mech",
    "univ": "横浜国立大学",
    "univShort": "横国大",
    "faculty": "理工学部 機械・材料・海洋系学科（機械工学EP）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "機械工学教育プログラム 前期",
    "quota": 56,
    "quotaNote": "Kei-Net・マナビジョン 2027年度",
    "hensachi": 57.5,
    "kyoteRate": 73,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1000,
    "nijiMax": 1200,
    "kyoteBreakdown": "英200（R160/L40） 数200 国200 理200（物・化） 地公100 情報100",
    "kyoteNote": "",
    "nijiBreakdown": "英語300・数学450（Ⅰ〜Ⅲ・A〜C）・理科450（物理・化学）",
    "nijiNote": "自己推薦書の提出あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 1395,
        "avg": 1483.16
      },
      {
        "year": 2025,
        "min": 1477.8,
        "avg": 1557.23
      }
    ],
    "suitedFor": [
      "2次の数学・物理で勝負したい人",
      "2次比率が高い入試が得意な人",
      "ものづくり・機械に興味がある人"
    ],
    "footnotes": [
      "一般選抜では2段階選抜（足切り）を実施しない（2027年度選抜要項）",
      "合格最低点・平均点・倍率は河合塾Kei-Net掲載の大学公表データ（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1170",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1190/nyushi/rikou/"
    ]
  },
  {
    "id": "ynu-info",
    "univ": "横浜国立大学",
    "univShort": "横国大",
    "faculty": "理工学部 数物・電子情報系学科（情報工学EP）",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "情報工学教育プログラム 前期",
    "quota": 45,
    "quotaNote": "マナビジョン 2027年度",
    "hensachi": 57.5,
    "kyoteRate": 77,
    "bairitsu": 3.8,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1000,
    "nijiMax": 1200,
    "kyoteBreakdown": "英200（R160/L40） 数200 国200 理200（物・化） 地公100 情報100",
    "kyoteNote": "",
    "nijiBreakdown": "英語300・数学450（Ⅰ〜Ⅲ・A〜C）・理科450（物理・化学）",
    "nijiNote": "マナビジョン掲載（機械工学EPと同一配点）",
    "results": [
      {
        "year": 2026,
        "min": 1514,
        "avg": 1579.17
      },
      {
        "year": 2025,
        "min": 1572.6,
        "avg": 1653.01
      }
    ],
    "suitedFor": [
      "2次の数学・物理で勝負したい人",
      "情報工学・CSを学びたい人",
      "共テでも8割近く取れる人"
    ],
    "footnotes": [
      "一般選抜では2段階選抜（足切り）を実施しない（2027年度選抜要項）",
      "合格最低点・平均点・倍率は河合塾Kei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "2次配点はマナビジョン（2027年度）による。Kei-Net入試科目ページでは未確認"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1170/general/border_rate",
      "https://search.keinet.ne.jp/1170/general/exam_result",
      "https://manabi.benesse.ne.jp/daigaku/school/1190/nyushi/rikou/"
    ]
  },
  {
    "id": "chiba-lit-behav",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "文学部 人文学科 行動科学コース",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "行動科学コース 前期",
    "quota": 49,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 57.5,
    "kyoteRate": 74,
    "bairitsu": 3.6,
    "bairitsuYear": 2026,
    "totalMax": 1025,
    "kyoteMax": 475,
    "nijiMax": 550,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公・理から3科目150（各50） 情報25",
    "kyoteNote": "文型（地公2・理1）/理型（理2・地公1）を選択可（Kei-Net）",
    "nijiBreakdown": "国語200・数学150・英語200",
    "nijiNote": "2次数学あり（数Ⅰ・Ⅱ・A・B・C、範囲限定）",
    "results": [
      {
        "year": 2026,
        "min": 644,
        "avg": 682
      },
      {
        "year": 2025,
        "min": 616,
        "avg": 664
      }
    ],
    "suitedFor": [
      "2次の国数英3教科が得意な人",
      "心理学・社会学に関心がある人",
      "理型の共テ科目でも受験したい人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "2段階選抜の予告なし（令和8年度募集要項で予告は法政経・医学科のみ）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/bun/index.html"
    ]
  },
  {
    "id": "chiba-lit-hist",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "文学部 人文学科 歴史学コース",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "歴史学コース 前期",
    "quota": 23,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 60,
    "kyoteRate": 74,
    "bairitsu": 4,
    "bairitsuYear": 2026,
    "totalMax": 1075,
    "kyoteMax": 475,
    "nijiMax": 600,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公100（2科目） 理50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "国語200・英語200・地歴200（日本史・世界史から1）",
    "nijiNote": "2次に数学なし・地歴あり",
    "results": [
      {
        "year": 2026,
        "min": 731,
        "avg": 763
      },
      {
        "year": 2025,
        "min": 733,
        "avg": 759
      }
    ],
    "suitedFor": [
      "日本史・世界史の論述が得意な人",
      "2次に数学を使いたくない人",
      "歴史を深く研究したい人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "2段階選抜の予告なし（令和8年度募集要項で予告は法政経・医学科のみ）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/bun/index.html"
    ]
  },
  {
    "id": "chiba-lit-jeu",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "文学部 人文学科 日本・ユーラシア文化コース",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "日本・ユーラシア文化コース 前期",
    "quota": 28,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 60,
    "kyoteRate": 74,
    "bairitsu": 4.9,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公100（2科目） 理50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "国語300・英語300・地歴300（日本史・世界史から1）",
    "nijiNote": "2次に数学なし。英語資格による加点（最大10点）あり",
    "results": [
      {
        "year": 2026,
        "min": 900,
        "avg": 956
      },
      {
        "year": 2025,
        "min": 867,
        "avg": 906
      }
    ],
    "suitedFor": [
      "国語・地歴の記述が得意な人",
      "日本やユーラシアの文化を学びたい人",
      "2次比率の高い入試で逆転したい人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "2段階選抜の予告なし（令和8年度募集要項で予告は法政経・医学科のみ）",
      "英語資格・検定試験による個別英語への加点制度あり（任意、詳細は要項）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/bun/index.html"
    ]
  },
  {
    "id": "chiba-lit-intl",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "文学部 人文学科 国際言語文化学コース",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "国際言語文化学コース 前期",
    "quota": 25,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 57.5,
    "kyoteRate": 74,
    "bairitsu": 2.2,
    "bairitsuYear": 2026,
    "totalMax": 1025,
    "kyoteMax": 475,
    "nijiMax": 550,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公100（2科目） 理50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "国語200・英語200・地歴150（日本史・世界史から1）",
    "nijiNote": "2次に数学なし",
    "results": [
      {
        "year": 2026,
        "min": 677,
        "avg": 712
      },
      {
        "year": 2025,
        "min": 686,
        "avg": 729
      }
    ],
    "suitedFor": [
      "英語・国語の記述が得意な人",
      "言語学・外国文化に関心がある人",
      "2次に数学を使いたくない人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "2段階選抜の予告なし（令和8年度募集要項で予告は法政経・医学科のみ）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/bun/index.html"
    ]
  },
  {
    "id": "chiba-intl",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "国際教養学部 国際教養学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "国際教養学科 前期",
    "quota": 83,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 57.5,
    "kyoteRate": 72,
    "bairitsu": 3.2,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公・理から3科目150（各50） 情報25",
    "kyoteNote": "文型/理型の2パターンあり（Kei-Net）",
    "nijiBreakdown": "英語300・国語または理科300・地歴または数学300",
    "nijiNote": "英語必須＋2教科選択（マナビジョン表記）。英語資格による加点・満点換算制度あり",
    "results": [
      {
        "year": 2026,
        "min": 861,
        "avg": 923
      },
      {
        "year": 2025,
        "min": 866,
        "avg": 946
      }
    ],
    "suitedFor": [
      "英語の記述で高得点を狙える人",
      "文理の得意科目を選んで受けたい人",
      "国際的・学際的に学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "2次の選択方法はマナビジョンの注記による（Kei-Netは英資換算を含む表記で読み方が異なるため要項で確認）",
      "英語資格・検定試験による個別英語への加点制度あり（任意、詳細は要項）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kokusaikyouyou/index.html"
    ]
  },
  {
    "id": "chiba-edu-elem",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "教育学部 小学校コース",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "小学校コース 前期",
    "quota": 100,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 52.5,
    "kyoteRate": 68,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 1475,
    "kyoteMax": 475,
    "nijiMax": 1000,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公・理から3科目150（各50） 情報25",
    "kyoteNote": "地公・理から3科目選択（各50）",
    "nijiBreakdown": "英語200・数学300・国語300・面接200",
    "nijiNote": "面接あり（配点200）",
    "results": [
      {
        "year": 2026,
        "min": 747,
        "avg": 815
      },
      {
        "year": 2025,
        "min": 714,
        "avg": 778
      }
    ],
    "suitedFor": [
      "2次の国数英をバランス良く解ける人",
      "小学校教員を目指す人",
      "面接で意欲を伝えられる人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "2次比率が約68%と高い"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kyouiku/index.html",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf"
    ]
  },
  {
    "id": "chiba-edu-jjpn",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "教育学部 中学校コース 国語科教育分野",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "国語科教育分野 前期",
    "quota": 6,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 55,
    "kyoteRate": 71,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 1475,
    "kyoteMax": 475,
    "nijiMax": 1000,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公・理から3科目150（各50） 情報25",
    "kyoteNote": "地公・理から3科目選択（各50）",
    "nijiBreakdown": "国語300・数学150・英語250・専門適性検査300",
    "nijiNote": "専門適性検査（集団討論）",
    "results": [],
    "suitedFor": [
      "国語の記述が得意な人",
      "中学国語の教員を目指す人",
      "集団討論に対応できる人"
    ],
    "footnotes": [
      "倍率はKei-Net掲載の大学公表データ（受験者÷合格者）",
      "合格者10名未満のため合格最低点・平均点は非公表（Kei-Net）",
      "「専門適性検査」の配点はKei-Netでは『その他』、マナビジョンでは『調査書』と表記。大学要項では専門適性検査（2026年度要項）",
      "2次比率が約68%と高い"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "none"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kyouiku/index.html",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf"
    ]
  },
  {
    "id": "chiba-edu-jsoc",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "教育学部 中学校コース 社会科教育分野",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "社会科教育分野 前期",
    "quota": 5,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 55,
    "kyoteRate": 76,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 1475,
    "kyoteMax": 475,
    "nijiMax": 1000,
    "kyoteBreakdown": "国50 数50 英50（R40/L10） 地公200（2科目） 理100 情報25",
    "kyoteNote": "地歴公民2科目重視型",
    "nijiBreakdown": "国語300・数学200・英語200・専門適性検査300",
    "nijiNote": "専門適性検査（集団討論）",
    "results": [],
    "suitedFor": [
      "共テ地歴公民で高得点の人",
      "中学社会の教員を目指す人",
      "集団討論に対応できる人"
    ],
    "footnotes": [
      "倍率はKei-Net掲載の大学公表データ（受験者÷合格者）",
      "合格者10名未満のため合格最低点・平均点は非公表（Kei-Net）",
      "「専門適性検査」の配点はKei-Netでは『その他』、マナビジョンでは『調査書』と表記。大学要項では専門適性検査（2026年度要項）",
      "2次比率が約68%と高い"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "none"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kyouiku/index.html",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf"
    ]
  },
  {
    "id": "chiba-edu-jmath",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "教育学部 中学校コース 数学科教育分野",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "数学科教育分野 前期",
    "quota": 8,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 57.5,
    "kyoteRate": 71,
    "bairitsu": 3.9,
    "bairitsuYear": 2026,
    "totalMax": 1475,
    "kyoteMax": 475,
    "nijiMax": 1000,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 理100（2科目） 地公50 情報25",
    "kyoteNote": "理型：理2科目・地公1科目",
    "nijiBreakdown": "数学500・理科100（1科目）・英語150・専門適性検査250",
    "nijiNote": "専門適性検査（グループ討論）",
    "results": [],
    "suitedFor": [
      "2次数学500点で勝負したい人",
      "中学数学の教員を目指す人",
      "討論で考えを説明できる人"
    ],
    "footnotes": [
      "倍率はKei-Net掲載の大学公表データ（受験者÷合格者）",
      "合格者10名未満のため合格最低点・平均点は非公表（Kei-Net）",
      "「専門適性検査」の配点はKei-Netでは『その他』、マナビジョンでは『調査書』と表記。大学要項では専門適性検査（2026年度要項）",
      "2次比率が約68%と高い"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "none"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kyouiku/index.html",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf"
    ]
  },
  {
    "id": "chiba-edu-jsci",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "教育学部 中学校コース 理科教育分野",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "理科教育分野 前期",
    "quota": 8,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 55,
    "kyoteRate": 70,
    "bairitsu": 3.6,
    "bairitsuYear": 2026,
    "totalMax": 1475,
    "kyoteMax": 475,
    "nijiMax": 1000,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 理100（2科目） 地公50 情報25",
    "kyoteNote": "理型：理2科目・地公1科目",
    "nijiBreakdown": "数学200・理科400（2科目）・英語200・専門適性検査200",
    "nijiNote": "専門適性検査（記述・集団討論）",
    "results": [],
    "suitedFor": [
      "2次理科2科目で稼げる人",
      "中学理科の教員を目指す人",
      "記述・討論に対応できる人"
    ],
    "footnotes": [
      "倍率はKei-Net掲載の大学公表データ（受験者÷合格者）",
      "合格者10名未満のため合格最低点・平均点は非公表（Kei-Net）",
      "「専門適性検査」の配点はKei-Netでは『その他』、マナビジョンでは『調査書』と表記。大学要項では専門適性検査（2026年度要項）",
      "2次比率が約68%と高い"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "none"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kyouiku/index.html",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf"
    ]
  },
  {
    "id": "chiba-edu-jtech",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "教育学部 中学校コース 技術科教育分野",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "技術科教育分野 前期",
    "quota": 5,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 50,
    "kyoteRate": 59,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 1475,
    "kyoteMax": 475,
    "nijiMax": 1000,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 理100（2科目） 地公50 情報25",
    "kyoteNote": "理型：理2科目・地公1科目",
    "nijiBreakdown": "数学200・理科150（1科目）・英語150・専門適性検査500",
    "nijiNote": "専門適性検査（技術分野の課題）",
    "results": [],
    "suitedFor": [
      "ものづくりの課題が得意な人",
      "技術科教員を目指す人",
      "共テ6割前後から挑戦したい人"
    ],
    "footnotes": [
      "倍率はKei-Net掲載の大学公表データ（受験者÷合格者）",
      "合格者10名未満のため合格最低点・平均点は非公表（Kei-Net）",
      "「専門適性検査」の配点はKei-Netでは『その他』、マナビジョンでは『調査書』と表記。大学要項では専門適性検査（2026年度要項）",
      "2次比率が約68%と高い"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "none"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kyouiku/index.html",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf"
    ]
  },
  {
    "id": "chiba-edu-music",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "教育学部 小中専門教科コース 音楽科教育分野",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "音楽科教育分野 前期",
    "quota": 9,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 45,
    "kyoteRate": 60,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 1475,
    "kyoteMax": 475,
    "nijiMax": 1000,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公・理から3科目150（各50） 情報25",
    "kyoteNote": "地公・理から3科目選択（各50）",
    "nijiBreakdown": "英語150・国語または数学150・実技500・専門適性検査200",
    "nijiNote": "実技（声楽・ピアノ・聴音等）・専門適性検査",
    "results": [],
    "suitedFor": [
      "音楽の実技に自信がある人",
      "音楽科教員を目指す人",
      "実技重視の配点が合う人"
    ],
    "footnotes": [
      "倍率はKei-Net掲載の大学公表データ（受験者÷合格者）",
      "合格者10名未満のため合格最低点・平均点は非公表（Kei-Net）",
      "「専門適性検査」の配点はKei-Netでは『その他』、マナビジョンでは『調査書』と表記。大学要項では専門適性検査（2026年度要項）",
      "2次比率が約68%と高い"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "none"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kyouiku/index.html",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf"
    ]
  },
  {
    "id": "chiba-edu-art",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "教育学部 小中専門教科コース 図画工作・美術科教育分野",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "図画工作・美術科教育分野 前期",
    "quota": 10,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 47.5,
    "kyoteRate": 59,
    "bairitsu": 1.7,
    "bairitsuYear": 2026,
    "totalMax": 1475,
    "kyoteMax": 475,
    "nijiMax": 1000,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公・理から3科目150（各50） 情報25",
    "kyoteNote": "地公・理から3科目選択（各50）",
    "nijiBreakdown": "英語200・国語または数学200・実技300・専門適性検査300",
    "nijiNote": "実技（静物デッサン）・専門適性検査",
    "results": [
      {
        "year": 2026,
        "min": 867,
        "avg": 950
      },
      {
        "year": 2025,
        "min": 772,
        "avg": 854
      }
    ],
    "suitedFor": [
      "デッサンなど実技が得意な人",
      "図工・美術の教員を目指す人",
      "共テ6割前後から挑戦したい人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "「専門適性検査」の配点はKei-Netでは『その他』、マナビジョンでは『調査書』と表記。大学要項では専門適性検査（2026年度要項）",
      "2次比率が約68%と高い"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kyouiku/index.html",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf"
    ]
  },
  {
    "id": "chiba-edu-pe",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "教育学部 小中専門教科コース 保健体育科教育分野",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "保健体育科教育分野 前期",
    "quota": 18,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 47.5,
    "kyoteRate": 63,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 1475,
    "kyoteMax": 475,
    "nijiMax": 1000,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公・理から3科目150（各50） 情報25",
    "kyoteNote": "地公・理から3科目選択（各50）",
    "nijiBreakdown": "英語200・国語または数学200・実技300・専門適性検査300",
    "nijiNote": "実技（基礎的運動技能）・専門適性検査。運動歴調書（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 787,
        "avg": 870
      },
      {
        "year": 2025,
        "min": 786,
        "avg": 862
      }
    ],
    "suitedFor": [
      "運動の実技に自信がある人",
      "保健体育の教員を目指す人",
      "実技と学科を両立できる人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "「専門適性検査」の配点はKei-Netでは『その他』、マナビジョンでは『調査書』と表記。大学要項では専門適性検査（2026年度要項）",
      "2次比率が約68%と高い"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kyouiku/index.html",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf"
    ]
  },
  {
    "id": "chiba-edu-home",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "教育学部 小中専門教科コース 家庭科教育分野",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "家庭科教育分野 前期",
    "quota": 10,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 50,
    "kyoteRate": 60,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 1475,
    "kyoteMax": 475,
    "nijiMax": 1000,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公・理から3科目150（各50） 情報25",
    "kyoteNote": "地公・理から3科目選択（各50）",
    "nijiBreakdown": "国語300・数学200・英語250・専門適性検査250",
    "nijiNote": "専門適性検査（集団討論を含むグループ活動）",
    "results": [
      {
        "year": 2026,
        "min": 736,
        "avg": 801
      },
      {
        "year": 2025,
        "min": 692,
        "avg": 758
      }
    ],
    "suitedFor": [
      "2次国語で稼げる人",
      "家庭科教員を目指す人",
      "グループ活動に対応できる人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "「専門適性検査」の配点はKei-Netでは『その他』、マナビジョンでは『調査書』と表記。大学要項では専門適性検査（2026年度要項）",
      "2次比率が約68%と高い"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kyouiku/index.html",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf"
    ]
  },
  {
    "id": "chiba-edu-eng",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "教育学部 英語教育コース",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "英語教育コース 前期",
    "quota": 25,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 57.5,
    "kyoteRate": 67,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 1475,
    "kyoteMax": 475,
    "nijiMax": 1000,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公・理から3科目150（各50） 情報25",
    "kyoteNote": "地公・理から3科目選択（各50）",
    "nijiBreakdown": "英語300・国語または数学300・ライティング200・専門適性検査200",
    "nijiNote": "ライティング・専門適性検査（英語によるグループ活動）。英語資格加点（最大30点）",
    "results": [
      {
        "year": 2026,
        "min": 938,
        "avg": 1002
      },
      {
        "year": 2025,
        "min": 877,
        "avg": 947
      }
    ],
    "suitedFor": [
      "英語の記述・ライティングが得意な人",
      "英語教員を目指す人",
      "英語で話し合いができる人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "「専門適性検査」の配点はKei-Netでは『その他』、マナビジョンでは『調査書』と表記。大学要項では専門適性検査（2026年度要項）",
      "2次比率が約68%と高い"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kyouiku/index.html",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf"
    ]
  },
  {
    "id": "chiba-edu-sne",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "教育学部 特別支援教育コース",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "特別支援教育コース 前期",
    "quota": 17,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 52.5,
    "kyoteRate": 62,
    "bairitsu": 1.9,
    "bairitsuYear": 2026,
    "totalMax": 1475,
    "kyoteMax": 475,
    "nijiMax": 1000,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公・理から3科目150（各50） 情報25",
    "kyoteNote": "地公・理から3科目選択（各50）",
    "nijiBreakdown": "英語200・数学300・国語300・面接200",
    "nijiNote": "面接あり（配点200）",
    "results": [
      {
        "year": 2026,
        "min": 625,
        "avg": 725
      },
      {
        "year": 2025,
        "min": 704,
        "avg": 766
      }
    ],
    "suitedFor": [
      "特別支援教育に関心がある人",
      "2次国数英で得点できる人",
      "面接で意欲を伝えられる人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "2次比率が約68%と高い"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kyouiku/index.html",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf"
    ]
  },
  {
    "id": "chiba-edu-early",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "教育学部 乳幼児教育コース",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "乳幼児教育コース 前期",
    "quota": 15,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 52.5,
    "kyoteRate": 68,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 1475,
    "kyoteMax": 475,
    "nijiMax": 1000,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公・理から3科目150（各50） 情報25",
    "kyoteNote": "地公・理から3科目選択（各50）",
    "nijiBreakdown": "英語200・数学300・国語300・専門適性検査200",
    "nijiNote": "専門適性検査あり",
    "results": [
      {
        "year": 2026,
        "min": 793,
        "avg": 864
      },
      {
        "year": 2025,
        "min": 784,
        "avg": 862
      }
    ],
    "suitedFor": [
      "幼稚園・保育の教員を目指す人",
      "2次国数英で得点できる人",
      "適性検査に向けて準備できる人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "「専門適性検査」の配点はKei-Netでは『その他』、マナビジョンでは『調査書』と表記。大学要項では専門適性検査（2026年度要項）",
      "2次比率が約68%と高い"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kyouiku/index.html",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf"
    ]
  },
  {
    "id": "chiba-edu-yogo",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "教育学部 養護教諭コース",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "養護教諭コース 前期",
    "quota": 20,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 52.5,
    "kyoteRate": 65,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 1475,
    "kyoteMax": 475,
    "nijiMax": 1000,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 理100（2科目） 地公50 情報25",
    "kyoteNote": "理型：理2科目・地公1科目",
    "nijiBreakdown": "英語300・理科300（物・化・生から1）・保健300・面接100",
    "nijiNote": "保健（保健体育）の筆記・集団面接あり。2次に数学・国語なし",
    "results": [
      {
        "year": 2026,
        "min": 826,
        "avg": 909
      },
      {
        "year": 2025,
        "min": 722,
        "avg": 800
      }
    ],
    "suitedFor": [
      "養護教諭（保健室の先生）志望",
      "理科1科目と保健で勝負したい人",
      "面接で意欲を伝えられる人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "2次比率が約68%と高い"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kyouiku/index.html",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf"
    ]
  },
  {
    "id": "chiba-sci-math",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "理学部 数学・情報数理学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "数学・情報数理学科 前期",
    "quota": 29,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 60,
    "kyoteRate": 75,
    "bairitsu": 6,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 理100（2科目） 地公50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学600・英語150・理科150（物・化・生・地から1）",
    "nijiNote": "2次数学600点の数学重視。英語資格による加点（最大10点）あり",
    "results": [
      {
        "year": 2026,
        "min": 806,
        "avg": 861
      },
      {
        "year": 2025,
        "min": 776,
        "avg": 856
      }
    ],
    "suitedFor": [
      "2次数学600点で勝負したい人",
      "数学・情報数理を学びたい人",
      "数学の記述力に自信がある人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "英語資格・検定試験による個別英語への加点制度あり（任意、詳細は要項）",
      "2次比率が約65%と高い"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/ri/index.html"
    ]
  },
  {
    "id": "chiba-sci-phys",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "理学部 物理学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "物理学科 前期",
    "quota": 23,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 60,
    "kyoteRate": 77,
    "bairitsu": 6.2,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 理100（物理必須＋化・生から1） 地公50 情報25",
    "kyoteNote": "共テ物理必須",
    "nijiBreakdown": "数学300・英語200・理科400（物理300・化学100）",
    "nijiNote": "英語資格による加点（最大10点）あり",
    "results": [
      {
        "year": 2026,
        "min": 831,
        "avg": 879
      },
      {
        "year": 2025,
        "min": 769,
        "avg": 814
      }
    ],
    "suitedFor": [
      "2次の物理で高得点を狙える人",
      "物理学を深く学びたい人",
      "数学・物理の記述が得意な人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "英語資格・検定試験による個別英語への加点制度あり（任意、詳細は要項）",
      "2次比率が約65%と高い"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/ri/index.html"
    ]
  },
  {
    "id": "chiba-sci-chem",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "理学部 化学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "化学科 前期",
    "quota": 31,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 60,
    "kyoteRate": 77,
    "bairitsu": 5.1,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 理100（化学必須＋物・生・地から1） 地公50 情報25",
    "kyoteNote": "共テ化学必須",
    "nijiBreakdown": "数学250・英語200・理科450（化学300必須＋物・生・地から1 150）",
    "nijiNote": "英語資格による加点（最大10点）あり",
    "results": [
      {
        "year": 2026,
        "min": 886,
        "avg": 942
      },
      {
        "year": 2025,
        "min": 764,
        "avg": 834
      }
    ],
    "suitedFor": [
      "2次の化学で高得点を狙える人",
      "化学を深く学びたい人",
      "理科2科目を仕上げられる人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "英語資格・検定試験による個別英語への加点制度あり（任意、詳細は要項）",
      "2次比率が約65%と高い"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/ri/index.html"
    ]
  },
  {
    "id": "chiba-sci-bio",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "理学部 生物学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "生物学科 前期",
    "quota": 29,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 57.5,
    "kyoteRate": 71,
    "bairitsu": 3.4,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 理100（2科目） 地公50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学150・英語200・理科550（生物350必須＋物・化から1 200）",
    "nijiNote": "英語資格による加点（最大10点）あり",
    "results": [
      {
        "year": 2026,
        "min": 813,
        "avg": 906
      },
      {
        "year": 2025,
        "min": 781,
        "avg": 835
      }
    ],
    "suitedFor": [
      "2次の生物で稼げる人",
      "数学の比重が低い方がよい人",
      "生命科学を学びたい人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "英語資格・検定試験による個別英語への加点制度あり（任意、詳細は要項）",
      "2次比率が約65%と高い"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/ri/index.html"
    ]
  },
  {
    "id": "chiba-sci-earth",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "理学部 地球科学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "地球科学科 前期",
    "quota": 30,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 57.5,
    "kyoteRate": 72,
    "bairitsu": 3.3,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 理100（2科目） 地公50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学250・英語250・理科400（物・化・生・地から1）",
    "nijiNote": "英語資格による加点（最大10点）あり",
    "results": [
      {
        "year": 2026,
        "min": 774,
        "avg": 838
      },
      {
        "year": 2025,
        "min": 694,
        "avg": 755
      }
    ],
    "suitedFor": [
      "2次理科1科目で稼げる人",
      "地学・地球科学に関心がある人",
      "数英理をバランス良く解ける人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "英語資格・検定試験による個別英語への加点制度あり（任意、詳細は要項）",
      "2次比率が約65%と高い"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/ri/index.html"
    ]
  },
  {
    "id": "chiba-eng-arch",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "工学部 総合工学科 建築学コース",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "建築学コース 前期",
    "quota": 50,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 6.2,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 理100（物理・化学） 地公50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学300・英語300・理科300（物理200・化学100）",
    "nijiNote": "英語資格による加点あり",
    "results": [
      {
        "year": 2026,
        "min": 829,
        "avg": 873
      },
      {
        "year": 2025,
        "min": 714,
        "avg": 780
      }
    ],
    "suitedFor": [
      "2次の数学・物理で稼げる人",
      "建築・デザインに関心がある人",
      "高倍率でも挑める人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "英語資格による個別英語への加点（最大10点、マナビジョン表記）",
      "2次比率が約65%と高い",
      "共テ理科の科目指定はマナビジョン表記（物理・化学と読める）。要項で確認"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kou/index.html"
    ]
  },
  {
    "id": "chiba-eng-urban",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "工学部 総合工学科 都市工学コース",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "都市工学コース 前期",
    "quota": 30,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 57.5,
    "kyoteRate": 74,
    "bairitsu": 4.1,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 理100（物理・化学） 地公50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学300・英語300・理科300（物理・化学）",
    "nijiNote": "英語資格による加点あり",
    "results": [
      {
        "year": 2026,
        "min": 806,
        "avg": 869
      },
      {
        "year": 2025,
        "min": 698,
        "avg": 765
      }
    ],
    "suitedFor": [
      "2次の数学・理科で稼げる人",
      "まちづくり・インフラに関心",
      "英語資格を加点に使いたい人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "英語資格による個別英語への加点（最大30点、マナビジョン表記）",
      "2次比率が約65%と高い",
      "共テ理科の科目指定はマナビジョン表記（物理・化学と読める）。要項で確認",
      "2次理科（物理・化学）の配点内訳は未確認"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kou/index.html"
    ]
  },
  {
    "id": "chiba-eng-design",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "工学部 総合工学科 デザインコース",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "デザインコース 前期",
    "quota": 44,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 57.5,
    "kyoteRate": 73,
    "bairitsu": 3.8,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 理100（物理・化学） 地公50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学300・英語300・理科300（物理・化学）",
    "nijiNote": "英語資格による加点あり",
    "results": [
      {
        "year": 2026,
        "min": 813,
        "avg": 882
      },
      {
        "year": 2025,
        "min": 699,
        "avg": 768
      }
    ],
    "suitedFor": [
      "工業デザインに関心がある人",
      "2次の数英理で得点できる人",
      "英語資格を加点に使いたい人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "英語資格による個別英語への加点（最大30点、マナビジョン表記）",
      "2次比率が約65%と高い",
      "共テ理科の科目指定はマナビジョン表記（物理・化学と読める）。要項で確認",
      "2次理科（物理・化学）の配点内訳は未確認"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kou/index.html"
    ]
  },
  {
    "id": "chiba-eng-mech",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "工学部 総合工学科 機械工学コース",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "機械工学コース 前期",
    "quota": 55,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 60,
    "kyoteRate": 72,
    "bairitsu": 4.7,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 理100（物理・化学） 地公50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学300・英語300・理科300（物理200・化学100）",
    "nijiNote": "英語資格による加点あり",
    "results": [
      {
        "year": 2026,
        "min": 790,
        "avg": 851
      },
      {
        "year": 2025,
        "min": 692,
        "avg": 750
      }
    ],
    "suitedFor": [
      "2次の物理で稼げる人",
      "機械・ロボットに関心がある人",
      "数学・物理の記述が得意な人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "英語資格による個別英語への加点（最大10点、マナビジョン表記）",
      "2次比率が約65%と高い",
      "共テ理科の科目指定はマナビジョン表記（物理・化学と読める）。要項で確認"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kou/index.html"
    ]
  },
  {
    "id": "chiba-eng-bme",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "工学部 総合工学科 医工学コース",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "医工学コース 前期",
    "quota": 30,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 57.5,
    "kyoteRate": 73,
    "bairitsu": 3.5,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 理100（物理・化学） 地公50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学300・英語300・理科300（物理200・化学100）",
    "nijiNote": "英語資格による加点あり",
    "results": [
      {
        "year": 2026,
        "min": 786,
        "avg": 829
      },
      {
        "year": 2025,
        "min": 650,
        "avg": 735
      }
    ],
    "suitedFor": [
      "医療機器・医工学に関心がある人",
      "2次の数学・物理で稼げる人",
      "英語資格を加点に使いたい人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "英語資格による個別英語への加点（最大30点、マナビジョン表記）",
      "2次比率が約65%と高い",
      "共テ理科の科目指定はマナビジョン表記（物理・化学と読める）。要項で確認"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kou/index.html"
    ]
  },
  {
    "id": "chiba-eng-ee",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "工学部 総合工学科 電気電子工学コース",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "電気電子工学コース 前期",
    "quota": 56,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 57.5,
    "kyoteRate": 72,
    "bairitsu": 3.9,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 理100（物理・化学） 地公50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学300・英語300・理科300（物理200・化学100）",
    "nijiNote": "英語資格による加点あり",
    "results": [
      {
        "year": 2026,
        "min": 761,
        "avg": 825
      },
      {
        "year": 2025,
        "min": 673,
        "avg": 733
      }
    ],
    "suitedFor": [
      "電気・電子回路に関心がある人",
      "2次の物理で稼げる人",
      "共テ7割台から狙いたい人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "英語資格による個別英語への加点（最大10点、マナビジョン表記）",
      "2次比率が約65%と高い",
      "共テ理科の科目指定はマナビジョン表記（物理・化学と読める）。要項で確認"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kou/index.html"
    ]
  },
  {
    "id": "chiba-eng-mat",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "工学部 総合工学科 物質科学コース",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "物質科学コース 前期",
    "quota": 70,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 57.5,
    "kyoteRate": 71,
    "bairitsu": 3.2,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 理100（物理・化学） 地公50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学300・英語300・理科300（物理・化学）",
    "nijiNote": "英語資格による加点あり",
    "results": [
      {
        "year": 2026,
        "min": 769,
        "avg": 825
      },
      {
        "year": 2025,
        "min": 669,
        "avg": 707
      }
    ],
    "suitedFor": [
      "材料・物性に関心がある人",
      "2次の数英理で得点できる人",
      "募集人員の多いコースを狙う人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "英語資格による個別英語への加点（最大30点、マナビジョン表記）",
      "2次比率が約65%と高い",
      "共テ理科の科目指定はマナビジョン表記（物理・化学と読める）。要項で確認",
      "2次理科（物理・化学）の配点内訳は未確認"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kou/index.html"
    ]
  },
  {
    "id": "chiba-eng-chem",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "工学部 総合工学科 共生応用化学コース",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "共生応用化学コース 前期",
    "quota": 72,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 57.5,
    "kyoteRate": 74,
    "bairitsu": 3.6,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 理100（物理・化学） 地公50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学300・英語300・理科300（物理100・化学200）",
    "nijiNote": "英語資格による加点あり",
    "results": [
      {
        "year": 2026,
        "min": 802,
        "avg": 863
      },
      {
        "year": 2025,
        "min": 649,
        "avg": 710
      }
    ],
    "suitedFor": [
      "2次の化学で稼げる人",
      "応用化学・環境化学に関心",
      "英語資格を加点に使いたい人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "英語資格による個別英語への加点（最大30点、マナビジョン表記）",
      "2次比率が約65%と高い",
      "共テ理科の科目指定はマナビジョン表記（物理・化学と読める）。要項で確認"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kou/index.html"
    ]
  },
  {
    "id": "chiba-hort-hort",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "園芸学部 園芸学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "園芸学科 前期",
    "quota": 44,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 55,
    "kyoteRate": 71,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 理100（2科目） 地公50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学300・英語300・理科300（物・化・生から1）",
    "nijiNote": "英語資格による加点あり（最大30点、マナビジョン表記）",
    "results": [
      {
        "year": 2026,
        "min": 705,
        "avg": 772
      },
      {
        "year": 2025,
        "min": 640,
        "avg": 698
      }
    ],
    "suitedFor": [
      "植物・園芸に関心がある人",
      "2次の数英理で得点できる人",
      "共テ7割前後から狙いたい人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "英語資格・検定試験による個別英語への加点制度あり（任意、詳細は要項）",
      "2次比率が約65%と高い"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/engei/index.html"
    ]
  },
  {
    "id": "chiba-hort-abc",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "園芸学部 応用生命化学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "応用生命化学科 前期",
    "quota": 20,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 55,
    "kyoteRate": 72,
    "bairitsu": 5.2,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 理100（2科目） 地公50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学300・英語300・理科300（物・化・生から1）",
    "nijiNote": "英語資格による加点あり（最大30点、マナビジョン表記）",
    "results": [
      {
        "year": 2026,
        "min": 789,
        "avg": 844
      },
      {
        "year": 2025,
        "min": 698,
        "avg": 758
      }
    ],
    "suitedFor": [
      "生化学・食品化学に関心がある人",
      "2次の理科で稼げる人",
      "高倍率でも挑める人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "英語資格・検定試験による個別英語への加点制度あり（任意、詳細は要項）",
      "2次比率が約65%と高い"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/engei/index.html"
    ]
  },
  {
    "id": "chiba-hort-land",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "園芸学部 緑地環境学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "緑地環境学科 前期",
    "quota": 46,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 52.5,
    "kyoteRate": 69,
    "bairitsu": 3.5,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 理100（2科目） 地公50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学300・英語300・理科300（物・化・生から1）",
    "nijiNote": "英語資格による加点あり（最大30点、マナビジョン表記）",
    "results": [
      {
        "year": 2026,
        "min": 716,
        "avg": 772
      },
      {
        "year": 2025,
        "min": 585,
        "avg": 657
      }
    ],
    "suitedFor": [
      "造園・環境に関心がある人",
      "2次の数英理で得点できる人",
      "共テ7割弱から狙いたい人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "英語資格・検定試験による個別英語への加点制度あり（任意、詳細は要項）",
      "2次比率が約65%と高い"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/engei/index.html"
    ]
  },
  {
    "id": "chiba-hort-econ",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "園芸学部 食料資源経済学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "食料資源経済学科 前期",
    "quota": 23,
    "quotaNote": "マナビジョン・Kei-Net 2027年度（約）",
    "hensachi": 55,
    "kyoteRate": 69,
    "bairitsu": 5.3,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公・理から3科目150（各50） 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学450・英語450",
    "nijiNote": "英語資格による加点あり（最大30点、マナビジョン表記）",
    "results": [
      {
        "year": 2026,
        "min": 766,
        "avg": 853
      },
      {
        "year": 2025,
        "min": 657,
        "avg": 737
      }
    ],
    "suitedFor": [
      "2次は数英2科目で勝負したい人",
      "農業・食料の経済に関心がある人",
      "理科を2次で使いたくない人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "英語資格・検定試験による個別英語への加点制度あり（任意、詳細は要項）",
      "2次比率が約65%と高い"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/engei/index.html"
    ]
  },
  {
    "id": "chiba-med-local",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "医学部 医学科（千葉県地域枠）",
    "category": "医",
    "isMedical": true,
    "quotaLabel": "医学科 前期 千葉県地域枠",
    "quota": 10,
    "quotaNote": "マナビジョン 2027年度（一般枠82名とは別枠）",
    "hensachi": 67.5,
    "kyoteRate": 85,
    "bairitsu": 1.5,
    "bairitsuYear": 2026,
    "totalMax": 1475,
    "kyoteMax": 475,
    "nijiMax": 1000,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公50 理100（2科目） 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学300・英語300・理科300（物・化・生から2）・面接100",
    "nijiNote": "面接100点。配点は一般枠と同一",
    "results": [
      {
        "year": 2026,
        "min": 893,
        "avg": 982
      },
      {
        "year": 2025,
        "min": 929,
        "avg": 988
      }
    ],
    "suitedFor": [
      "千葉県の地域医療に従事したい人",
      "2次の数英理で高得点を狙える人",
      "面接対策も丁寧に準備できる人"
    ],
    "footnotes": [
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）",
      "第1段階選抜: 予告倍率 約3倍（令和8年度募集要項、医学科）",
      "地域枠の出願要件（卒業後の勤務条件等）は募集要項で確認",
      "2次理科の科目指定は要項で要確認（既存の一般枠エントリと同じ扱い）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_subject_sp/1105",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/i/index.html",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf"
    ]
  },
  {
    "id": "chiba-law",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "法政経学部 法政経学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "法政経学科 前期",
    "quota": 290,
    "quotaNote": "マナビジョン 2027年度",
    "hensachi": 60,
    "kyoteRate": 75,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公100 理50 情報25",
    "kyoteNote": "理は基礎2科目または専門1科目",
    "nijiBreakdown": "国語300・数学300・英語300",
    "nijiNote": "英語資格・検定試験による加点あり（最大10点、任意）",
    "results": [
      {
        "year": 2026,
        "min": 775,
        "avg": 838
      },
      {
        "year": 2025,
        "min": 727,
        "avg": 789
      }
    ],
    "suitedFor": [
      "2次の国数英3教科がバランス良い人",
      "2次比率が高い入試で逆転したい人",
      "法・政治・経済を横断して学びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約3.5倍（令和8年度募集要項）",
      "2次（国数英）が総合の約65%を占める",
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/houseikei/"
    ]
  },
  {
    "id": "chiba-ds",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "情報・データサイエンス学部 情報・データサイエンス学科",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "情報・データサイエンス学科 前期",
    "quota": 70,
    "quotaNote": "マナビジョン 2027年度",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 3.6,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公50 理100（物・化） 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学300・英語300・理科300（物理200・化学100）",
    "nijiNote": "英語資格の活用可",
    "results": [
      {
        "year": 2026,
        "min": 792,
        "avg": 868
      },
      {
        "year": 2025,
        "min": 697,
        "avg": 756
      }
    ],
    "suitedFor": [
      "2次の数学と物理が得意な人",
      "2次比率が高い入試で逆転したい人",
      "情報・データ科学を学びたい人"
    ],
    "footnotes": [
      "個別学力検査で受験者平均点に満たない教科があると不合格となる場合あり（令和8年度募集要項）",
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/jouhoude-/"
    ]
  },
  {
    "id": "chiba-med",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "医学部 医学科（一般枠）",
    "category": "医",
    "isMedical": true,
    "quotaLabel": "医学科 前期 一般枠",
    "quota": 82,
    "quotaNote": "別に千葉県地域枠10名（マナビジョン 2027年度）",
    "hensachi": 67.5,
    "kyoteRate": 86,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 1475,
    "kyoteMax": 475,
    "nijiMax": 1000,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公50 理100（2科目） 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学300・英語300・理科300（物・化・生から2）・面接100",
    "nijiNote": "面接100点",
    "results": [
      {
        "year": 2026,
        "min": 1039,
        "avg": 1094
      },
      {
        "year": 2025,
        "min": 990,
        "avg": 1041
      }
    ],
    "suitedFor": [
      "2次の数英理で高得点を狙える人",
      "共テ圧縮配点で2次重視が合う人",
      "面接対策も丁寧に準備できる人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約3倍（令和8年度募集要項）",
      "個別学力検査で受験者平均点に満たない教科があると不合格となる場合あり",
      "2次理科の科目指定は要項で要確認（要項PDFの抽出結果が不明瞭）",
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/i/",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/heikin/i/"
    ]
  },
  {
    "id": "chiba-pharm",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "薬学部（薬学科・薬科学科一括）",
    "category": "薬",
    "isMedical": false,
    "quotaLabel": "薬学部 前期（一括募集）",
    "quota": 70,
    "quotaNote": "マナビジョン 2027年度",
    "hensachi": 62.5,
    "kyoteRate": 79,
    "bairitsu": 5.1,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公50 理100（2科目） 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学300・英語300・理科300（化学必須＋物理/生物）",
    "nijiNote": "英語資格による加点あり（任意）。面接なし",
    "results": [
      {
        "year": 2026,
        "min": 862,
        "avg": 930
      },
      {
        "year": 2025,
        "min": 772,
        "avg": 842
      }
    ],
    "suitedFor": [
      "化学を軸に2次で稼げる人",
      "2次比率が高い入試が得意な人",
      "薬学科か薬科学科か入学後に選びたい人"
    ],
    "footnotes": [
      "学科は一括募集",
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/yaku/"
    ]
  },
  {
    "id": "chiba-nurs",
    "univ": "千葉大学",
    "univShort": "千葉大",
    "faculty": "看護学部 看護学科",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "看護学科 前期",
    "quota": 56,
    "quotaNote": "マナビジョン 2027年度",
    "hensachi": 52.5,
    "kyoteRate": 64,
    "bairitsu": 2.5,
    "bairitsuYear": 2026,
    "totalMax": 1375,
    "kyoteMax": 475,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公50 理100（2科目） 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "英語300・理科500・面接100（2027年度・マナビジョン）",
    "nijiNote": "令和8年度要項では数学250・理科250・英語300・面接100。2027年度の内訳は要確認",
    "results": [
      {
        "year": 2026,
        "min": 823,
        "avg": 888
      },
      {
        "year": 2025,
        "min": 723,
        "avg": 804
      }
    ],
    "suitedFor": [
      "英語と理科で2次を戦える人",
      "面接で看護への思いを語れる人",
      "国立の看護単科学部で学びたい人"
    ],
    "footnotes": [
      "2次の科目内訳が令和8年度要項とマナビジョン2027年度掲載で異なる（合計900は同じ）",
      "個別学力検査で受験者平均点に満たない教科があると不合格となる場合あり",
      "合格最低点・平均点・倍率はKei-Net掲載の大学公表データ（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1105/general/border_rate",
      "https://search.keinet.ne.jp/general/exam_result/1105",
      "https://www.chiba-u.jp/admissions/files/pdf/R8ippansenbatsubosyuyoko.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1125/nyushi/kango/"
    ]
  },
  {
    "id": "hiroshima-econ",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "経済学部 経済学科（昼間コース）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学科",
    "quota": 95,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 55,
    "kyoteRate": 71,
    "bairitsu": 1.7,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 1000,
    "nijiMax": 800,
    "kyoteBreakdown": "国200 地歴公民200 数200(IA・ⅡBC) 理100 英200(R100・L100) 情報100",
    "kyoteNote": "",
    "nijiBreakdown": "英400・数400",
    "nijiNote": "2次は英語・数学（国語なし）",
    "results": [
      {
        "year": 2026,
        "min": 1214,
        "avg": 1285
      },
      {
        "year": 2025,
        "min": 1117,
        "avg": 1175.3
      }
    ],
    "suitedFor": [
      "数学が得意な文系",
      "英語・数学で2次を戦いたい人",
      "共テ型で幅広く得点できる人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "夜間主コースは別募集（本アプリ未収録）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result"
    ]
  },
  {
    "id": "hiroshima-edu-elem",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "教育学部 第一類（学校教育系） 初等教育学",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "コース・プログラム",
    "quota": 100,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 52.5,
    "kyoteRate": 66,
    "bairitsu": 1.3,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 1000,
    "nijiMax": 800,
    "kyoteBreakdown": "文科系: 国200 数200(IA・ⅡBC) 理100(基礎2or発展2) 英200(R100・L100) 情報100 地歴公民200(2科目)／理科系: 理200(2科目)・地歴公民100(1科目)",
    "kyoteNote": "文科系①②・理科系から選択",
    "nijiBreakdown": "国・数・英から2科目（各400）",
    "nijiNote": "2次は国数英から2科目選択",
    "results": [
      {
        "year": 2026,
        "min": 1156,
        "avg": 1238.8
      },
      {
        "year": 2025,
        "min": 1129,
        "avg": 1218.2
      }
    ],
    "suitedFor": [
      "小学校教員を目指す人",
      "得意な2科目を選んで戦う人",
      "文理どちらからも受けたい人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "合否成績は文科系型の値。理科系型は2026年度 最低1159・平均1239.3／2025年度 最低1155・平均1255.6（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=015"
    ]
  },
  {
    "id": "hiroshima-edu-sne",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "教育学部 第一類（学校教育系） 特別支援教育学",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "コース・プログラム",
    "quota": 22,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 52.5,
    "kyoteRate": 63,
    "bairitsu": 1.5,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 1000,
    "nijiMax": 800,
    "kyoteBreakdown": "文科系: 国200 数200(IA・ⅡBC) 理100(基礎2or発展2) 英200(R100・L100) 情報100 地歴公民200(2科目)／理科系: 理200(2科目)・地歴公民100(1科目)",
    "kyoteNote": "文科系①②・理科系から選択",
    "nijiBreakdown": "国・数・英から2科目（各400）",
    "nijiNote": "2次は国数英から2科目選択",
    "results": [
      {
        "year": 2026,
        "min": 1115,
        "avg": 1181.7
      },
      {
        "year": 2025,
        "min": 1069,
        "avg": 1172.4
      }
    ],
    "suitedFor": [
      "特別支援教育を学びたい人",
      "得意な2科目を選んで戦う人",
      "文理どちらからも受けたい人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "合否成績は文科系型の値（理科系型は合格者10名未満のため非公表）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=015"
    ]
  },
  {
    "id": "hiroshima-edu-sci",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "教育学部 第二類（科学文化教育系） 理科教育学",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "コース・プログラム",
    "quota": 17,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 52.5,
    "kyoteRate": 73,
    "bairitsu": 1.5,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 1000,
    "nijiMax": 800,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理200(2科目) 英200(R100・L100) 情報100 地歴公民100(1科目)",
    "kyoteNote": "",
    "nijiBreakdown": "数300・理500(2科目)",
    "nijiNote": "理科重視。2次に英語・国語なし",
    "results": [
      {
        "year": 2026,
        "min": 1135,
        "avg": 1235.7
      },
      {
        "year": 2025,
        "min": 1125,
        "avg": 1227.8
      }
    ],
    "suitedFor": [
      "理科2科目が得点源の人",
      "理科の教員を目指す人",
      "2次で英語を使いたくない人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=015"
    ]
  },
  {
    "id": "hiroshima-edu-math",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "教育学部 第二類（科学文化教育系） 数学教育学",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "コース・プログラム",
    "quota": 15,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 52.5,
    "kyoteRate": 72,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 1000,
    "nijiMax": 800,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理200(2科目) 英200(R100・L100) 情報100 地歴公民100(1科目)",
    "kyoteNote": "",
    "nijiBreakdown": "数600・理200(1科目)",
    "nijiNote": "数学重視。2次に英語・国語なし",
    "results": [
      {
        "year": 2026,
        "min": 1206,
        "avg": 1335.6
      },
      {
        "year": 2025,
        "min": 1171,
        "avg": 1294.7
      }
    ],
    "suitedFor": [
      "数学が最大の得点源の人",
      "数学の教員を目指す人",
      "2次で英語を使いたくない人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=015"
    ]
  },
  {
    "id": "hiroshima-edu-tech",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "教育学部 第二類（科学文化教育系） 技術情報教育学",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "コース・プログラム",
    "quota": 11,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 47.5,
    "kyoteRate": 62,
    "bairitsu": 2.2,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 1000,
    "nijiMax": 800,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理200(2科目) 英200(R100・L100) 情報100 地歴公民100(1科目)",
    "kyoteNote": "",
    "nijiBreakdown": "数400・理400(1科目)",
    "nijiNote": "2次に英語・国語なし",
    "results": [
      {
        "year": 2026,
        "min": 1114,
        "avg": 1196.3
      },
      {
        "year": 2025,
        "min": 1016,
        "avg": 1162
      }
    ],
    "suitedFor": [
      "技術・情報科の教員を目指す人",
      "数学と理科1科目で戦いたい人",
      "2次で英語を使いたくない人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=015"
    ]
  },
  {
    "id": "hiroshima-edu-soc",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "教育学部 第二類（科学文化教育系） 社会認識教育学",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "コース・プログラム",
    "quota": 13,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 1000,
    "nijiMax": 800,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理100(基礎2or発展2) 英200(R100・L100) 情報100 地歴公民200(2科目)",
    "kyoteNote": "パターン①（理科基礎）・②（理科発展）から選択",
    "nijiBreakdown": "国・数・英から2科目（各400）",
    "nijiNote": "2次は国数英から2科目選択",
    "results": [
      {
        "year": 2026,
        "min": 1287,
        "avg": 1348.4
      },
      {
        "year": 2025,
        "min": 1169,
        "avg": 1257.5
      }
    ],
    "suitedFor": [
      "社会科の教員を目指す人",
      "地歴公民を共テで稼げる人",
      "得意な2科目を選んで戦う人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=015"
    ]
  },
  {
    "id": "hiroshima-edu-jlit",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "教育学部 第三類（言語文化教育系） 国語文化教育学",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "コース・プログラム",
    "quota": 17,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 55,
    "kyoteRate": 68,
    "bairitsu": 1.4,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 1000,
    "nijiMax": 800,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理100(基礎2or発展2) 英200(R100・L100) 情報100 地歴公民200(2科目)",
    "kyoteNote": "パターン①・②から選択",
    "nijiBreakdown": "国400(必須)・数または英400",
    "nijiNote": "国語記述あり（必須）",
    "results": [
      {
        "year": 2026,
        "min": 1181,
        "avg": 1273.4
      },
      {
        "year": 2025,
        "min": 1205,
        "avg": 1275.1
      }
    ],
    "suitedFor": [
      "国語の記述が得意な人",
      "国語の教員を目指す人",
      "英語か数学の得意な方で戦う人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=015"
    ]
  },
  {
    "id": "hiroshima-edu-eng",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "教育学部 第三類（言語文化教育系） 英語文化教育学",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "コース・プログラム",
    "quota": 13,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 52.5,
    "kyoteRate": 68,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 1000,
    "nijiMax": 800,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理100(基礎2or発展2) 英200(R100・L100) 情報100 地歴公民200(2科目)",
    "kyoteNote": "パターン①・②から選択",
    "nijiBreakdown": "英600・国200",
    "nijiNote": "英語重視。国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 1286,
        "avg": 1341.3
      },
      {
        "year": 2025,
        "min": 1128,
        "avg": 1240.5
      }
    ],
    "suitedFor": [
      "英語が最大の武器の人",
      "英語の教員を目指す人",
      "数学の2次を避けたい人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=015"
    ]
  },
  {
    "id": "hiroshima-edu-jle",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "教育学部 第三類（言語文化教育系） 日本語・日本文化教育学",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "コース・プログラム",
    "quota": 15,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 52.5,
    "kyoteRate": 66,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 1000,
    "nijiMax": 800,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理100(基礎2or発展2) 英200(R100・L100) 情報100 地歴公民200(2科目)",
    "kyoteNote": "パターン①・②から選択",
    "nijiBreakdown": "国・数・英から2科目（各400）",
    "nijiNote": "2次は国数英から2科目選択",
    "results": [
      {
        "year": 2026,
        "min": 1186,
        "avg": 1232.5
      },
      {
        "year": 2025,
        "min": 1081,
        "avg": 1173
      }
    ],
    "suitedFor": [
      "日本語教育に関心がある人",
      "得意な2科目を選んで戦う人",
      "共テで地歴公民を稼げる人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=015"
    ]
  },
  {
    "id": "hiroshima-edu-multi",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "教育学部 第三類（言語文化教育系） 多文化・グローバル教育学",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "コース・プログラム",
    "quota": 4,
    "quotaNote": "2027年度（Kei-Net。文科系・理科系の内訳は要項で確認）",
    "hensachi": 55,
    "kyoteRate": 67,
    "bairitsu": 2.2,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 1000,
    "nijiMax": 800,
    "kyoteBreakdown": "文科系: 国200 数200(IA・ⅡBC) 理100(基礎2or発展2) 英200(R100・L100) 情報100 地歴公民200(2科目)／理科系: 理200(2科目)・地歴公民100(1科目)",
    "kyoteNote": "文科系①②・理科系から選択（理科系は2027年度新規：パスナビ）",
    "nijiBreakdown": "国・数・英から2科目（各400）",
    "nijiNote": "2次は国数英から2科目選択",
    "results": [],
    "suitedFor": [
      "多文化共生・国際教育に関心ある人",
      "得意な2科目を選んで戦う人",
      "文理どちらからも受けたい人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "合否成績は合格者10名未満のため非公表（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "none"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=015"
    ]
  },
  {
    "id": "hiroshima-edu-pe",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "教育学部 第四類（生涯活動教育系） 健康スポーツ教育学",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "コース・プログラム",
    "quota": 18,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": null,
    "kyoteRate": 72,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 1200,
    "kyoteMax": 800,
    "nijiMax": 400,
    "kyoteBreakdown": "国200 数100(1科目) 理100 英200(R100・L100) 情報100 地歴公民100(1科目)",
    "kyoteNote": "パターン①（理科基礎）・②（理科発展）から選択",
    "nijiBreakdown": "実技400",
    "nijiNote": "学科試験なし。実技のみ",
    "results": [
      {
        "year": 2026,
        "min": 916,
        "avg": 955.7
      },
      {
        "year": 2025,
        "min": 950,
        "avg": 972.1
      }
    ],
    "suitedFor": [
      "運動・競技の実技に自信がある人",
      "保健体育の教員を目指す人",
      "学科の2次試験を避けたい人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "河合塾のボーダー偏差値は設定なし（共テ得点率のみ）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=015"
    ]
  },
  {
    "id": "hiroshima-edu-home",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "教育学部 第四類（生涯活動教育系） 家政教育学",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "コース・プログラム",
    "quota": 12,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 50,
    "kyoteRate": 64,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 1000,
    "nijiMax": 800,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理100(基礎2or発展2) 英200(R100・L100) 情報100 地歴公民200(2科目)",
    "kyoteNote": "パターン①・②から選択",
    "nijiBreakdown": "国・数・英から2科目（各400）",
    "nijiNote": "2次は国数英から2科目選択",
    "results": [
      {
        "year": 2026,
        "min": 1087,
        "avg": 1163.4
      },
      {
        "year": 2025,
        "min": 1034,
        "avg": 1087.3
      }
    ],
    "suitedFor": [
      "家庭科の教員を目指す人",
      "得意な2科目を選んで戦う人",
      "衣食住・生活科学に関心ある人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=015"
    ]
  },
  {
    "id": "hiroshima-edu-music",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "教育学部 第四類（生涯活動教育系） 音楽教育学",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "コース・プログラム",
    "quota": 16,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": null,
    "kyoteRate": 63,
    "bairitsu": 1.2,
    "bairitsuYear": 2026,
    "totalMax": 1300,
    "kyoteMax": 800,
    "nijiMax": 500,
    "kyoteBreakdown": "国200 数100(1科目) 理100 英200(R100・L100) 情報100 地歴公民100(1科目)",
    "kyoteNote": "パターン①・②から選択",
    "nijiBreakdown": "実技500",
    "nijiNote": "学科試験なし。実技のみ",
    "results": [
      {
        "year": 2026,
        "min": 802,
        "avg": 901.3
      },
      {
        "year": 2025,
        "min": 860,
        "avg": 927.2
      }
    ],
    "suitedFor": [
      "演奏など音楽の実技に自信ある人",
      "音楽の教員を目指す人",
      "学科の2次試験を避けたい人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "河合塾のボーダー偏差値は設定なし（共テ得点率のみ）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=015"
    ]
  },
  {
    "id": "hiroshima-edu-art",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "教育学部 第四類（生涯活動教育系） 美術教育学",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "コース・プログラム",
    "quota": 5,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": null,
    "kyoteRate": 61,
    "bairitsu": 1,
    "bairitsuYear": 2026,
    "totalMax": 1300,
    "kyoteMax": 800,
    "nijiMax": 500,
    "kyoteBreakdown": "国200 数100(1科目) 理100 英200(R100・L100) 情報100 地歴公民100(1科目)",
    "kyoteNote": "パターン①・②から選択",
    "nijiBreakdown": "実技500",
    "nijiNote": "学科試験なし。実技のみ",
    "results": [],
    "suitedFor": [
      "デッサン等の実技に自信がある人",
      "美術の教員を目指す人",
      "学科の2次試験を避けたい人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "河合塾のボーダー偏差値は設定なし（共テ得点率のみ）",
      "合否成績は合格者10名未満のため非公表（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "none"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=015"
    ]
  },
  {
    "id": "hiroshima-edu-ped",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "教育学部 第五類（人間形成基礎系） 教育学",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "コース・プログラム",
    "quota": 20,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 57.5,
    "kyoteRate": 70,
    "bairitsu": 1.6,
    "bairitsuYear": 2026,
    "totalMax": 2400,
    "kyoteMax": 1600,
    "nijiMax": 800,
    "kyoteBreakdown": "国400 数400(IA・ⅡBC) 英400(R200・L200) 情報100 ／文科系: 理100・地歴公民200(2科目)／理科系: 理200(2科目)・地歴公民100(1科目)",
    "kyoteNote": "共テ比率が高い（約67%）。文科系①②・理科系から選択",
    "nijiBreakdown": "国・数・英から2科目（各400）",
    "nijiNote": "2次は国数英から2科目選択",
    "results": [
      {
        "year": 2026,
        "min": 1668,
        "avg": 1753
      },
      {
        "year": 2025,
        "min": 1578,
        "avg": 1723.5
      }
    ],
    "suitedFor": [
      "共テで高得点を取れる人",
      "教育学を学問として学びたい人",
      "得意な2科目を選んで戦う人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "合否成績は文科系型の値（理科系型は合格者10名未満のため非公表）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=015"
    ]
  },
  {
    "id": "hiroshima-edu-psy",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "教育学部 第五類（人間形成基礎系） 心理学",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "コース・プログラム",
    "quota": 16,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 57.5,
    "kyoteRate": 72,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 1000,
    "nijiMax": 800,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理100(基礎2or発展2) 英200(R100・L100) 情報100 地歴公民200(2科目)",
    "kyoteNote": "パターン①・②から選択",
    "nijiBreakdown": "国・数・英から2科目（各400）",
    "nijiNote": "2次は国数英から2科目選択",
    "results": [
      {
        "year": 2026,
        "min": 1248,
        "avg": 1300.2
      },
      {
        "year": 2025,
        "min": 1205,
        "avg": 1262.1
      }
    ],
    "suitedFor": [
      "心理学を学びたい人",
      "得意な2科目を選んで戦う人",
      "共テで地歴公民を稼げる人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=015"
    ]
  },
  {
    "id": "hiroshima-sci-math",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "理学部 数学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科",
    "quota": 26,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 52.5,
    "kyoteRate": 67,
    "bairitsu": 1.6,
    "bairitsuYear": 2026,
    "totalMax": 2400,
    "kyoteMax": 1000,
    "nijiMax": 1400,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理200(2科目) 英200(R100・L100) 情報100 地歴公民100(1科目)",
    "kyoteNote": "",
    "nijiBreakdown": "数700・理350(2科目)・英350",
    "nijiNote": "数学の配点が半分",
    "results": [
      {
        "year": 2026,
        "min": 1422,
        "avg": 1565.7
      },
      {
        "year": 2025,
        "min": 1320,
        "avg": 1456.5
      }
    ],
    "suitedFor": [
      "数学が最大の得点源の人",
      "数学を専門的に学びたい人",
      "2次の記述数学が得意な人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "共テ理科は基礎科目での代替可の旨の注記あり（Kei-Net、要項で確認）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=030"
    ]
  },
  {
    "id": "hiroshima-sci-phys",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "理学部 物理学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科",
    "quota": 36,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 52.5,
    "kyoteRate": 67,
    "bairitsu": 1.6,
    "bairitsuYear": 2026,
    "totalMax": 2400,
    "kyoteMax": 1000,
    "nijiMax": 1400,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理200(2科目) 英200(R100・L100) 情報100 地歴公民100(1科目)",
    "kyoteNote": "",
    "nijiBreakdown": "数500・理500(物理350必須＋1科目150)・英400",
    "nijiNote": "物理の比重が大きい",
    "results": [
      {
        "year": 2026,
        "min": 1410,
        "avg": 1512.2
      },
      {
        "year": 2025,
        "min": 1427,
        "avg": 1491.4
      }
    ],
    "suitedFor": [
      "物理が最大の得点源の人",
      "数学と物理で稼ぎたい人",
      "基礎物理学を学びたい人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=030"
    ]
  },
  {
    "id": "hiroshima-sci-chem",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "理学部 化学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科",
    "quota": 39,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 47.5,
    "kyoteRate": 65,
    "bairitsu": 1.5,
    "bairitsuYear": 2026,
    "totalMax": 2400,
    "kyoteMax": 1000,
    "nijiMax": 1400,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理200(2科目) 英200(R100・L100) 情報100 地歴公民100(1科目)",
    "kyoteNote": "",
    "nijiBreakdown": "数400・理600(化学必須＋1科目)・英400",
    "nijiNote": "理科の比重が大きい",
    "results": [
      {
        "year": 2026,
        "min": 1380,
        "avg": 1511.1
      },
      {
        "year": 2025,
        "min": 1348,
        "avg": 1471.3
      }
    ],
    "suitedFor": [
      "化学が得意な人",
      "理科2科目で稼ぎたい人",
      "共テより2次で勝負したい人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=030"
    ]
  },
  {
    "id": "hiroshima-sci-bio",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "理学部 生物科学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科",
    "quota": 29,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 55,
    "kyoteRate": 71,
    "bairitsu": 1.6,
    "bairitsuYear": 2026,
    "totalMax": 2400,
    "kyoteMax": 1000,
    "nijiMax": 1400,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理200(2科目) 英200(R100・L100) 情報100 地歴公民100(1科目)",
    "kyoteNote": "",
    "nijiBreakdown": "数400・理600(2科目)・英400",
    "nijiNote": "理科の比重が大きい",
    "results": [
      {
        "year": 2026,
        "min": 1339,
        "avg": 1489.9
      },
      {
        "year": 2025,
        "min": 1390,
        "avg": 1472.8
      }
    ],
    "suitedFor": [
      "生物が得意な人",
      "理科2科目で稼ぎたい人",
      "生命科学を基礎から学びたい人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=030"
    ]
  },
  {
    "id": "hiroshima-sci-earth",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "理学部 地球惑星システム学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科",
    "quota": 15,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 50,
    "kyoteRate": 67,
    "bairitsu": 1.6,
    "bairitsuYear": 2026,
    "totalMax": 2400,
    "kyoteMax": 1000,
    "nijiMax": 1400,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理200(2科目) 英200(R100・L100) 情報100 地歴公民100(1科目)",
    "kyoteNote": "",
    "nijiBreakdown": "数400・理600(2科目)・英400",
    "nijiNote": "理科の比重が大きい",
    "results": [
      {
        "year": 2026,
        "min": 1330,
        "avg": 1464
      },
      {
        "year": 2025,
        "min": 1354,
        "avg": 1463.9
      }
    ],
    "suitedFor": [
      "地球・惑星科学に興味がある人",
      "理科2科目で稼ぎたい人",
      "共テより2次で勝負したい人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=030"
    ]
  },
  {
    "id": "hiroshima-eng-1",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "工学部 第一類（機械・輸送・材料・エネルギー系）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "類",
    "quota": 122,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 50,
    "kyoteRate": 67,
    "bairitsu": 1.7,
    "bairitsuYear": 2026,
    "totalMax": 2600,
    "kyoteMax": 1000,
    "nijiMax": 1600,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理200(物理・化学) 英200(R100・L100) 情報100 地歴公民100(1科目)",
    "kyoteNote": "共テ理科は物理・化学",
    "nijiBreakdown": "数600・理600(物理・化学)・英400",
    "nijiNote": "数学・理科の比重が大きい",
    "results": [
      {
        "year": 2026,
        "min": 1494,
        "avg": 1619.4
      },
      {
        "year": 2025,
        "min": 1426,
        "avg": 1576.9
      }
    ],
    "suitedFor": [
      "機械・材料・エネルギーに関心ある人",
      "数学と物理・化学で稼げる人",
      "英語より理数で勝負したい人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=050"
    ]
  },
  {
    "id": "hiroshima-eng-3",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "工学部 第三類（応用化学・生物工学・化学工学系）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "類",
    "quota": 80,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 50,
    "kyoteRate": 67,
    "bairitsu": 1.5,
    "bairitsuYear": 2026,
    "totalMax": 2050,
    "kyoteMax": 850,
    "nijiMax": 1200,
    "kyoteBreakdown": "国100 数200(IA・ⅡBC) 理200(2科目) 英200(R100・L100) 情報100 地歴公民50(1科目)",
    "kyoteNote": "共テ国語・地歴公民の配点が小さい",
    "nijiBreakdown": "数400・理400(物理・化学)・英400",
    "nijiNote": "",
    "results": [
      {
        "year": 2026,
        "min": 1176,
        "avg": 1289.2
      },
      {
        "year": 2025,
        "min": 1161,
        "avg": 1265.6
      }
    ],
    "suitedFor": [
      "化学・生物工学に関心がある人",
      "国語・社会が苦手な理系",
      "英数理を均等に仕上げた人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=050"
    ]
  },
  {
    "id": "hiroshima-eng-4",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "工学部 第四類（建設・環境系）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "類",
    "quota": 72,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 52.5,
    "kyoteRate": 69,
    "bairitsu": 1.9,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1000,
    "nijiMax": 1200,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理200(2科目) 英200(R100・L100) 情報100 地歴公民100(1科目)",
    "kyoteNote": "",
    "nijiBreakdown": "数400・理400(物理・化学)・英400",
    "nijiNote": "",
    "results": [
      {
        "year": 2026,
        "min": 1345,
        "avg": 1433.3
      },
      {
        "year": 2025,
        "min": 1307,
        "avg": 1372.4
      }
    ],
    "suitedFor": [
      "建築・土木・環境に関心がある人",
      "英数理を均等に仕上げた人",
      "共テでも安定して得点できる人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=050"
    ]
  },
  {
    "id": "hiroshima-eng-sp",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "工学部 工学特別コース",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "コース",
    "quota": 30,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 50,
    "kyoteRate": 66,
    "bairitsu": 1.7,
    "bairitsuYear": 2026,
    "totalMax": 2500,
    "kyoteMax": 1000,
    "nijiMax": 1500,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理200(2科目) 英200(R100・L100) 情報100 地歴公民100(1科目)",
    "kyoteNote": "",
    "nijiBreakdown": "数500・理500(物化生から2)・英500",
    "nijiNote": "",
    "results": [
      {
        "year": 2026,
        "min": 1400,
        "avg": 1482.8
      },
      {
        "year": 2025,
        "min": 1396,
        "avg": 1496.1
      }
    ],
    "suitedFor": [
      "入学後に専門を選びたい人",
      "英数理を均等に仕上げた人",
      "生物も2次で使いたい人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=050"
    ]
  },
  {
    "id": "hiroshima-agri",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "生物生産学部 生物生産学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学部一括",
    "quota": 67,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 50,
    "kyoteRate": 68,
    "bairitsu": 1.4,
    "bairitsuYear": 2026,
    "totalMax": 2000,
    "kyoteMax": 1000,
    "nijiMax": 1000,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理200(2科目) 英200(R100・L100) 情報100 地歴公民100(1科目)",
    "kyoteNote": "",
    "nijiBreakdown": "数200・理600・英200",
    "nijiNote": "理科の比重が大きい（科目数は要項で確認）",
    "results": [
      {
        "year": 2026,
        "min": 1167,
        "avg": 1269.4
      },
      {
        "year": 2025,
        "min": 1253,
        "avg": 1315.4
      }
    ],
    "suitedFor": [
      "理科が最大の得点源の人",
      "食料・農学・水産に関心ある人",
      "共テと2次を均等に戦う人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "2次理科の科目数・内訳はKei-Netの表から読み取れず要項で確認",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result"
    ]
  },
  {
    "id": "hiroshima-hs-nurs-bun",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "医学部 保健学科 看護学専攻（文科系）",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "専攻",
    "quota": null,
    "quotaNote": "Kei-Net表記「推26」。文科系・理科系の内訳は要項で確認",
    "hensachi": 52.5,
    "kyoteRate": 64,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 1000,
    "nijiMax": 800,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理100(基礎2or発展2) 英200(R100・L100) 情報100 地歴公民200(2科目)",
    "kyoteNote": "文科系①②・理科系から選択",
    "nijiBreakdown": "国400・英400",
    "nijiNote": "国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 1136,
        "avg": 1207.6
      },
      {
        "year": 2025,
        "min": 1050,
        "avg": 1150.1
      }
    ],
    "suitedFor": [
      "国語・英語が得点源の人",
      "看護師を目指す文系の人",
      "数学の2次を避けたい人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "2次でいずれかの科目が専攻受験者平均点の60%未満の場合は不合格（パスナビ）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=035"
    ]
  },
  {
    "id": "hiroshima-hs-nurs-ri",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "医学部 保健学科 看護学専攻（理科系）",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "専攻",
    "quota": null,
    "quotaNote": "Kei-Net表記「推26」。文科系・理科系の内訳は要項で確認",
    "hensachi": 52.5,
    "kyoteRate": 65,
    "bairitsu": 2.2,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 1000,
    "nijiMax": 800,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理200(物化生から2) 英200(R100・L100) 情報100 地歴公民100(1科目)",
    "kyoteNote": "文科系①②・理科系から選択",
    "nijiBreakdown": "数400・英400",
    "nijiNote": "2次に理科なし",
    "results": [
      {
        "year": 2026,
        "min": 1063,
        "avg": 1142.8
      },
      {
        "year": 2025,
        "min": 1001,
        "avg": 1081.4
      }
    ],
    "suitedFor": [
      "数学・英語が得点源の人",
      "看護師を目指す理系の人",
      "2次で理科を使いたくない人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "2次でいずれかの科目が専攻受験者平均点の60%未満の場合は不合格（パスナビ）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=035"
    ]
  },
  {
    "id": "hiroshima-hs-pt-bun",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "医学部 保健学科 理学療法学専攻（文科系）",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "専攻",
    "quota": null,
    "quotaNote": "Kei-Net表記「推13」。文科系・理科系の内訳は要項で確認",
    "hensachi": 52.5,
    "kyoteRate": 67,
    "bairitsu": 1.4,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 1000,
    "nijiMax": 800,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理100(基礎2or発展2) 英200(R100・L100) 情報100 地歴公民200(2科目)",
    "kyoteNote": "文科系①②・理科系から選択",
    "nijiBreakdown": "国400・英400・面接（段階評価）",
    "nijiNote": "国語記述あり・面接あり",
    "results": [
      {
        "year": 2025,
        "min": 1076,
        "avg": 1155.6
      }
    ],
    "suitedFor": [
      "理学療法士を目指す人",
      "国語・英語が得点源の人",
      "面接に対応できる人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "2次でいずれかの科目が専攻受験者平均点の60%未満の場合は不合格（パスナビ）",
      "面接は段階評価（配点なし）。面接員全員が「不可」の場合は総合点に関係なく不合格（パスナビ）",
      "合否は文科系・理科系の区別なく総合点で判定（Kei-Net）",
      "2026年度の合否成績は合格者10名未満のため非公表",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=035"
    ]
  },
  {
    "id": "hiroshima-hs-pt-ri",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "医学部 保健学科 理学療法学専攻（理科系）",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "専攻",
    "quota": null,
    "quotaNote": "Kei-Net表記「推14」。文科系・理科系の内訳は要項で確認",
    "hensachi": 52.5,
    "kyoteRate": 65,
    "bairitsu": 1.3,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 1000,
    "nijiMax": 800,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理200(物化生から2) 英200(R100・L100) 情報100 地歴公民100(1科目)",
    "kyoteNote": "文科系①②・理科系から選択",
    "nijiBreakdown": "数400・英400・面接（段階評価）",
    "nijiNote": "面接あり",
    "results": [
      {
        "year": 2026,
        "min": 994,
        "avg": 1127
      },
      {
        "year": 2025,
        "min": 1043,
        "avg": 1137.4
      }
    ],
    "suitedFor": [
      "理学療法士を目指す人",
      "数学・英語が得点源の人",
      "面接に対応できる人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "2次でいずれかの科目が専攻受験者平均点の60%未満の場合は不合格（パスナビ）",
      "面接は段階評価（配点なし）。面接員全員が「不可」の場合は総合点に関係なく不合格（パスナビ）",
      "合否は文科系・理科系の区別なく総合点で判定（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=035"
    ]
  },
  {
    "id": "hiroshima-hs-ot-bun",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "医学部 保健学科 作業療法学専攻（文科系）",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "専攻",
    "quota": null,
    "quotaNote": "Kei-Net表記「推10」。文科系・理科系の内訳は要項で確認",
    "hensachi": 45,
    "kyoteRate": 59,
    "bairitsu": 1.1,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 1000,
    "nijiMax": 800,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理100(基礎2or発展2) 英200(R100・L100) 情報100 地歴公民200(2科目)",
    "kyoteNote": "文科系①②・理科系から選択",
    "nijiBreakdown": "国400・英400・面接（段階評価）",
    "nijiNote": "国語記述あり・面接あり",
    "results": [
      {
        "year": 2026,
        "min": 819,
        "avg": 1085
      },
      {
        "year": 2025,
        "min": 861,
        "avg": 998.7
      }
    ],
    "suitedFor": [
      "作業療法士を目指す人",
      "国語・英語が得点源の人",
      "面接に対応できる人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "2次でいずれかの科目が専攻受験者平均点の60%未満の場合は不合格（パスナビ）",
      "面接は段階評価（配点なし）。面接員全員が「不可」の場合は総合点に関係なく不合格（パスナビ）",
      "合否は文科系・理科系の区別なく総合点で判定（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=035"
    ]
  },
  {
    "id": "hiroshima-hs-ot-ri",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "医学部 保健学科 作業療法学専攻（理科系）",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "専攻",
    "quota": null,
    "quotaNote": "Kei-Net表記「推10」。文科系・理科系の内訳は要項で確認",
    "hensachi": 45,
    "kyoteRate": 61,
    "bairitsu": 1.4,
    "bairitsuYear": 2026,
    "totalMax": 1800,
    "kyoteMax": 1000,
    "nijiMax": 800,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理200(物化生から2) 英200(R100・L100) 情報100 地歴公民100(1科目)",
    "kyoteNote": "文科系①②・理科系から選択",
    "nijiBreakdown": "数400・英400・面接（段階評価）",
    "nijiNote": "面接あり",
    "results": [
      {
        "year": 2026,
        "min": 814,
        "avg": 975
      },
      {
        "year": 2025,
        "min": 821,
        "avg": 938.1
      }
    ],
    "suitedFor": [
      "作業療法士を目指す人",
      "数学・英語が得点源の人",
      "面接に対応できる人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "2次でいずれかの科目が専攻受験者平均点の60%未満の場合は不合格（パスナビ）",
      "面接は段階評価（配点なし）。面接員全員が「不可」の場合は総合点に関係なく不合格（パスナビ）",
      "合否は文科系・理科系の区別なく総合点で判定（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=035"
    ]
  },
  {
    "id": "hiroshima-oral-hyg",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "歯学部 口腔健康科学科 口腔保健学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "専攻",
    "quota": 13,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 50,
    "kyoteRate": 62,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 1500,
    "kyoteMax": 900,
    "nijiMax": 600,
    "kyoteBreakdown": "国200 数100(1科目) 英200(R100・L100) 情報100 地歴公民・理科から3科目(各100)",
    "kyoteNote": "地歴公民1科目選択時は理科発展2科目",
    "nijiBreakdown": "英200・面接200・国/数/理から1科目200",
    "nijiNote": "面接あり（配点200）",
    "results": [
      {
        "year": 2026,
        "min": 926,
        "avg": 982
      },
      {
        "year": 2025,
        "min": 951,
        "avg": 989
      }
    ],
    "suitedFor": [
      "歯科衛生士・口腔保健を学びたい人",
      "面接で志望を語れる人",
      "得意な1科目を選んで戦う人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=040"
    ]
  },
  {
    "id": "hiroshima-oral-eng",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "歯学部 口腔健康科学科 口腔工学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "専攻",
    "quota": 12,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 47.5,
    "kyoteRate": 59,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 1500,
    "kyoteMax": 1000,
    "nijiMax": 500,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理200(物化生から2) 英200(R100・L100) 情報100 地歴公民100(1科目)",
    "kyoteNote": "共テ比率が高い（約67%）",
    "nijiBreakdown": "数200・理100(1科目)・英200・面接（段階評価）",
    "nijiNote": "面接あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 804,
        "avg": 858.6
      },
      {
        "year": 2025,
        "min": 785,
        "avg": 823.4
      }
    ],
    "suitedFor": [
      "歯科技工・医療工学に関心ある人",
      "共テで得点を稼げる人",
      "面接に対応できる人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "面接で「受入不可」と評価された場合は総合点にかかわらず不合格（パスナビ）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=040"
    ]
  },
  {
    "id": "hiroshima-pharm-sci",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "薬学部 薬科学科",
    "category": "薬",
    "isMedical": false,
    "quotaLabel": "学科",
    "quota": 17,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 55,
    "kyoteRate": 74,
    "bairitsu": 1.7,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1000,
    "nijiMax": 1200,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理200(化学必須＋物/生から1) 英200(R100・L100) 情報100 地歴公民100(1科目)",
    "kyoteNote": "",
    "nijiBreakdown": "数400・理400(化学必須＋物/生から1)・英400",
    "nijiNote": "2次化学の足切りあり",
    "results": [
      {
        "year": 2026,
        "min": 1320,
        "avg": 1459.1
      },
      {
        "year": 2025,
        "min": 1419,
        "avg": 1499
      }
    ],
    "suitedFor": [
      "創薬・薬の研究者を目指す人",
      "化学が得意な人",
      "英数理を均等に仕上げた人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "2次化学が学科受験者平均点の60%未満の場合は不合格（パスナビ・薬学部の記載）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=045"
    ]
  },
  {
    "id": "hiroshima-ias-bun",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "総合科学部 総合科学科（文科系）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学科・型別",
    "quota": 42,
    "quotaNote": "Kei-Net掲載の募集人員（文科系・理科系共通の見出し値。内訳は要項で確認）",
    "hensachi": 55,
    "kyoteRate": 69,
    "bairitsu": 1.6,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1000,
    "nijiMax": 1200,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理100(基礎2or発展2) 英200(R100・L100) 情報100 地歴公民200(2科目)",
    "kyoteNote": "文科系①②・理科系から選択",
    "nijiBreakdown": "英600・小論文600",
    "nijiNote": "2次は英語と小論文",
    "results": [
      {
        "year": 2026,
        "min": 1512,
        "avg": 1601.5
      },
      {
        "year": 2025,
        "min": 1525,
        "avg": 1599.3
      }
    ],
    "suitedFor": [
      "小論文で力を発揮できる人",
      "英語が得意な人",
      "文理横断で幅広く学びたい人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=005"
    ]
  },
  {
    "id": "hiroshima-ias-ri",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "総合科学部 総合科学科（理科系）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科・型別",
    "quota": 42,
    "quotaNote": "Kei-Net掲載の募集人員（文科系・理科系共通の見出し値。内訳は要項で確認）",
    "hensachi": 52.5,
    "kyoteRate": 67,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1000,
    "nijiMax": 1200,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理200(2科目) 英200(R100・L100) 情報100 地歴公民100(1科目)",
    "kyoteNote": "",
    "nijiBreakdown": "数400・理800(2科目)",
    "nijiNote": "2次に英語なし。理科の比重が大きい",
    "results": [
      {
        "year": 2026,
        "min": 1338,
        "avg": 1474.8
      },
      {
        "year": 2025,
        "min": 1208,
        "avg": 1389.4
      }
    ],
    "suitedFor": [
      "理科2科目が得点源の人",
      "2次で英語を使いたくない人",
      "文理横断で幅広く学びたい人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=005"
    ]
  },
  {
    "id": "hiroshima-ias-ic-bun",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "総合科学部 国際共創学科（文科系）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学科・型別",
    "quota": 10,
    "quotaNote": "Kei-Net掲載の募集人員（文科系・理科系共通の見出し値。内訳は要項で確認）",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1000,
    "nijiMax": 1200,
    "kyoteBreakdown": "国200 数100(IA・ⅡBC) 理100(基礎2or発展2) 英300(R150・L150) 情報100 地歴公民200(2科目)",
    "kyoteNote": "英語の比重が大きい",
    "nijiBreakdown": "英800・国400",
    "nijiNote": "英語重視。国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 1562,
        "avg": 1659
      },
      {
        "year": 2025,
        "min": 1537,
        "avg": 1623.1
      }
    ],
    "suitedFor": [
      "英語が最大の武器の人",
      "国際的な課題に関心がある人",
      "数学の2次を避けたい人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=005"
    ]
  },
  {
    "id": "hiroshima-ias-ic-ri",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "総合科学部 国際共創学科（理科系）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学科・型別",
    "quota": 10,
    "quotaNote": "Kei-Net掲載の募集人員（文科系・理科系共通の見出し値。内訳は要項で確認）",
    "hensachi": 55,
    "kyoteRate": 70,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1000,
    "nijiMax": 1200,
    "kyoteBreakdown": "国100 数200(IA・ⅡBC) 理200(2科目) 英300(R150・L150) 情報100 地歴公民100(1科目)",
    "kyoteNote": "英語の比重が大きい",
    "nijiBreakdown": "英600・数600",
    "nijiNote": "2次は英語・数学",
    "results": [
      {
        "year": 2026,
        "min": 1350,
        "avg": 1440.7
      },
      {
        "year": 2025,
        "min": 1291,
        "avg": 1378.9
      }
    ],
    "suitedFor": [
      "英語と数学が得点源の人",
      "国際的な課題に関心がある人",
      "2次で理科を使いたくない人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=005"
    ]
  },
  {
    "id": "hiroshima-info-b",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "情報科学部 情報科学科（B型）",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "学科・型別",
    "quota": null,
    "quotaNote": "Kei-Net表記「推57」。A型・B型の内訳は要項で確認",
    "hensachi": 52.5,
    "kyoteRate": 67,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1000,
    "nijiMax": 1200,
    "kyoteBreakdown": "国200 数200(IA・ⅡBC) 理200(2科目) 英200(R100・L100) 情報100 地歴公民100(1科目)",
    "kyoteNote": "理科2科目型",
    "nijiBreakdown": "数800・英400",
    "nijiNote": "数学の比重が非常に大きい（数Ⅲ含む）",
    "results": [
      {
        "year": 2026,
        "min": 1292,
        "avg": 1402.2
      },
      {
        "year": 2025,
        "min": 1242,
        "avg": 1374.1
      }
    ],
    "suitedFor": [
      "数学が最大の得点源の人",
      "理科2科目で共テを受ける人",
      "情報科学を専門的に学びたい人"
    ],
    "footnotes": [
      "2段階選抜なし（Kei-Net）",
      "合否はA型・B型の区別なく総合点で判定（Kei-Net）。A型は別エントリ",
      "配点はKei-Net・パスナビ掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "合否成績はKei-Net掲載値（総合点）",
      "倍率は2026年度 受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/0720/subject/?facultyID=060"
    ]
  },
  {
    "id": "hiroshima-let",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "文学部 人文学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学部一括",
    "quota": 90,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 57.5,
    "kyoteRate": 72,
    "bairitsu": 1.3,
    "bairitsuYear": 2026,
    "totalMax": 2000,
    "kyoteMax": 1200,
    "nijiMax": 800,
    "kyoteBreakdown": "国200 地歴公民400(2科目) 数200(IA・ⅡBC) 理100(1科目) 英200(R100・L100) 情報100",
    "kyoteNote": "共テ比率が高い（60%）",
    "nijiBreakdown": "英400・国400",
    "nijiNote": "2教科型。国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 1320,
        "avg": 1410.8
      },
      {
        "year": 2025,
        "min": 1343,
        "avg": 1399.9
      }
    ],
    "suitedFor": [
      "共テ型で地歴公民が得意な人",
      "2次は英語・国語に絞りたい人",
      "数学の2次を避けたい文系"
    ],
    "footnotes": [
      "2段階選抜なし",
      "2026年度成績は大学公表資料（R08入試結果）とKei-Netで一致",
      "配点はKei-Net掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "倍率は受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://www.hiroshima-u.ac.jp/system/files/290712/R08_kekkajoho.pdf"
    ]
  },
  {
    "id": "hiroshima-law",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "法学部 法学科（昼間コース）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "昼間コース",
    "quota": 130,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 55,
    "kyoteRate": 73,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 1300,
    "kyoteMax": 900,
    "nijiMax": 400,
    "kyoteBreakdown": "国200 地歴公民200(2科目) 数100(IA or ⅡBCから1) 理100(1科目) 英200(R100・L100) 情報100",
    "kyoteNote": "共テ比率が高い（約69%）",
    "nijiBreakdown": "英200・国200",
    "nijiNote": "2教科型。国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 919,
        "avg": 964.9
      },
      {
        "year": 2025,
        "min": 926,
        "avg": 957.6
      }
    ],
    "suitedFor": [
      "共テで安定して稼げる人",
      "2次は英語・国語に絞りたい人",
      "共テ重視で逃げ切りたい人"
    ],
    "footnotes": [
      "2段階選抜なし",
      "配点はKei-Net掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "倍率は受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result"
    ]
  },
  {
    "id": "hiroshima-eng-2",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "工学部 第二類（半導体・電気システム情報系）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "類別募集",
    "quota": 80,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 50,
    "kyoteRate": 65,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 2500,
    "kyoteMax": 1000,
    "nijiMax": 1500,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(2科目) 英200(R100・L100) 情報100",
    "kyoteNote": "",
    "nijiBreakdown": "数500・理500(物理・化学)・英500",
    "nijiNote": "理科は物理・化学指定",
    "results": [
      {
        "year": 2026,
        "min": 1462,
        "avg": 1589.1
      },
      {
        "year": 2025,
        "min": 1373,
        "avg": 1520.7
      }
    ],
    "suitedFor": [
      "半導体・電気分野に関心がある人",
      "物理・化学がそろって得意な人",
      "2次の記述で挽回したい人"
    ],
    "footnotes": [
      "2段階選抜なし",
      "配点はKei-Net掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "倍率は受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result"
    ]
  },
  {
    "id": "hiroshima-info-a",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "情報科学部 情報科学科（A型）",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "A型（数学・英語型）",
    "quota": null,
    "quotaNote": "A型・B型の内訳は未確認。合否はA型・B型の区別なく総合点で判定",
    "hensachi": 52.5,
    "kyoteRate": 67,
    "bairitsu": 1.4,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1000,
    "nijiMax": 1200,
    "kyoteBreakdown": "国200 地歴公民200(2科目) 数200(IA・ⅡBC) 理100(1科目) 英200(R100・L100) 情報100",
    "kyoteNote": "A型は理科1科目・地歴公民2科目",
    "nijiBreakdown": "数800・英400",
    "nijiNote": "理科なし。数学の比重が非常に大きい",
    "results": [
      {
        "year": 2026,
        "min": 1297,
        "avg": 1454.8
      },
      {
        "year": 2025,
        "min": 1243,
        "avg": 1342.7
      }
    ],
    "suitedFor": [
      "数学が圧倒的に得意な人",
      "2次で理科を使いたくない人",
      "文系寄りから情報に進みたい人"
    ],
    "footnotes": [
      "2段階選抜なし",
      "B型（理科2科目型）は別区分",
      "配点はKei-Net掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "倍率は受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result"
    ]
  },
  {
    "id": "hiroshima-med",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "医学部 医学科",
    "category": "医",
    "isMedical": true,
    "quotaLabel": "一般枠（B配点＝一般型で表示）",
    "quota": 90,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 65,
    "kyoteRate": 83,
    "bairitsu": 3.5,
    "bairitsuYear": 2026,
    "totalMax": 3000,
    "kyoteMax": 1000,
    "nijiMax": 2000,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(2科目) 英200(R100・L100) 情報100",
    "kyoteNote": "",
    "nijiBreakdown": "数600・理600(2科目)・英600・面接200（B配点）",
    "nijiNote": "A配点（理科重視：英300・数300・理1200／英数重視：英800・数800・理200、各面接200）でも判定。受験者が型を選ぶ方式ではない",
    "results": [],
    "suitedFor": [
      "英数理のどれかが突出している人",
      "面接に備えられる人",
      "共テ8割台後半を狙える人"
    ],
    "footnotes": [
      "第1段階選抜: 志願者が募集人員の約3倍を超えた場合",
      "面接200点（大学要項で確認）",
      "2026年度成績は総点2800点満点で2027年度配点（3000点）と異なるため非掲載（参考: 2026 B配点 最低2161・平均2204.7／2800）",
      "配点はKei-Net掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "倍率は受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "none"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result",
      "https://www.hiroshima-u.ac.jp/index.php/system/files/297499/09_senbatsu_youkou.pdf"
    ]
  },
  {
    "id": "hiroshima-dent",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "歯学部 歯学科",
    "category": "歯",
    "isMedical": false,
    "quotaLabel": "学科別",
    "quota": 33,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 57.5,
    "kyoteRate": 73,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1000,
    "nijiMax": 1200,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(2科目) 英200(R100・L100) 情報100",
    "kyoteNote": "",
    "nijiBreakdown": "数400・理400(2科目)・英400・面接(点数記載なし)",
    "nijiNote": "面接必須（配点はKei-Netに記載なし）",
    "results": [
      {
        "year": 2026,
        "min": 1439,
        "avg": 1528.8
      },
      {
        "year": 2025,
        "min": 1393,
        "avg": 1478.6
      }
    ],
    "suitedFor": [
      "歯科医師を目指す人",
      "英数理を均等に仕上げた人",
      "面接で意欲を伝えられる人"
    ],
    "footnotes": [
      "2段階選抜なし",
      "配点はKei-Net掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "倍率は受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result"
    ]
  },
  {
    "id": "hiroshima-pharm",
    "univ": "広島大学",
    "univShort": "広島大",
    "faculty": "薬学部 薬学科",
    "category": "薬",
    "isMedical": false,
    "quotaLabel": "学科別",
    "quota": 33,
    "quotaNote": "2027年度（Kei-Net）",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 2200,
    "kyoteMax": 1000,
    "nijiMax": 1200,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200(IA・ⅡBC) 理200(化学必須＋1) 英200(R100・L100) 情報100",
    "kyoteNote": "",
    "nijiBreakdown": "数400・理400(化学必須＋1)・英400",
    "nijiNote": "理科は化学必須",
    "results": [
      {
        "year": 2026,
        "min": 1513,
        "avg": 1618.6
      },
      {
        "year": 2025,
        "min": 1523,
        "avg": 1611.4
      }
    ],
    "suitedFor": [
      "薬剤師を目指す人",
      "化学が得意な人",
      "英数理を均等に仕上げた人"
    ],
    "footnotes": [
      "2段階選抜なし",
      "配点はKei-Net掲載の2027年度値（大学要項の表は未確認）",
      "英語資格・検定試験のスコアを共テ英語の得点に換算して利用できる制度あり（要項で要確認）",
      "倍率は受験者÷合格者（Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1360/general/border_rate",
      "https://search.keinet.ne.jp/1360/general/exam_subject",
      "https://search.keinet.ne.jp/1360/general/exam_result"
    ]
  },
  {
    "id": "okayama-lit",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "文学部 人文学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "人文学科 前期",
    "quota": 120,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 73,
    "bairitsu": 3.1,
    "bairitsuYear": 2026,
    "totalMax": 1175,
    "kyoteMax": 775,
    "nijiMax": 400,
    "kyoteBreakdown": "国200 数100 英200（R160/L40） 地公200（2科目） 理50 情報25",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い（英語資格活用可）",
    "nijiBreakdown": "国語200・英語200",
    "nijiNote": "2次数学なし・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 842.3,
        "avg": 871.42
      },
      {
        "year": 2025,
        "min": 827.8,
        "avg": 864.3
      }
    ],
    "suitedFor": [
      "2次は国語と英語で勝負したい人",
      "共テ地歴公民2科目が得意な人",
      "数学を2次で使いたくない文系"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は大学データブック2027掲載の2026年度志願倍率（志願者÷募集人員）",
      "2026年度実質倍率2.4（データブック）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/bun/index.html"
    ]
  },
  {
    "id": "okayama-econ",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "経済学部 経済学科（昼間コース）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "経済学科 前期",
    "quota": 143,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 55,
    "kyoteRate": 69,
    "bairitsu": 4,
    "bairitsuYear": 2026,
    "totalMax": 1525,
    "kyoteMax": 925,
    "nijiMax": 600,
    "kyoteBreakdown": "国200 数200 英200（R160/L40） 地公・理から3科目300 情報25",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い（英語資格活用可）",
    "nijiBreakdown": "国語・数学・英語から2教科（各300）",
    "nijiNote": "選択パターンごとの目安人数で選抜後、残りは全パターン合算の得点順",
    "results": [
      {
        "year": 2026,
        "min": 1051.65,
        "avg": 1095.84
      },
      {
        "year": 2025,
        "min": 984.9,
        "avg": 1058.41
      }
    ],
    "suitedFor": [
      "2次の教科を3つから2つ選びたい人",
      "数学か国語のどちらかが得意な人",
      "共テ6教科で安定して取れる人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は大学データブック2027掲載の2026年度志願倍率（志願者÷募集人員）",
      "2026年度実質倍率3.2（データブック）",
      "夜間主コースは対象外"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/keizai/index.html"
    ]
  },
  {
    "id": "okayama-edu-elem",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "教育学部 学校教育教員養成課程 小学校教育専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "小学校教育専攻 前期",
    "quota": 71,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 52.5,
    "kyoteRate": 67,
    "bairitsu": 1.5,
    "bairitsuYear": 2026,
    "totalMax": 1350,
    "kyoteMax": 950,
    "nijiMax": 400,
    "kyoteBreakdown": "国200 数200 英200（R160/L40） 地公・理から3科目300 情報50",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い（英語資格活用可）",
    "nijiBreakdown": "国語・数学・英語・理科から2教科（各200、国語と理科の組合せ不可）または実技400（音楽・美術・体育）",
    "nijiNote": "2次は教科選択型または実技型",
    "results": [
      {
        "year": 2026,
        "min": 869.2,
        "avg": 912.93
      },
      {
        "year": 2025,
        "min": 881.8,
        "avg": 925.66
      }
    ],
    "suitedFor": [
      "共テで幅広く得点できる人",
      "2次の教科を自分で選びたい人",
      "小学校教員を目指す人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）",
      "課程全体の2026年度志願倍率は2.5（データブック）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/kyouiku/index.html"
    ]
  },
  {
    "id": "okayama-edu-jhs-bun",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "教育学部 学校教育教員養成課程 中学校教育専攻（文系）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "中学校教育専攻 文系 前期",
    "quota": 11,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 50,
    "kyoteRate": 72,
    "bairitsu": 1.2,
    "bairitsuYear": 2026,
    "totalMax": 1350,
    "kyoteMax": 950,
    "nijiMax": 400,
    "kyoteBreakdown": "国200 数200 英200（R160/L40） 地公・理から3科目300 情報50",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い（英語資格活用可）",
    "nijiBreakdown": "国語200・英語200",
    "nijiNote": "2次は国語・英語",
    "results": [
      {
        "year": 2026,
        "min": 911.1,
        "avg": 980.35
      },
      {
        "year": 2025,
        "min": 943.5,
        "avg": 975.66
      }
    ],
    "suitedFor": [
      "国語・英語の記述が得意な人",
      "共テ地歴・理科で稼げる人",
      "中学の文系教科の教員志望の人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）",
      "課程全体の2026年度志願倍率は2.5（データブック）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/kyouiku/index.html"
    ]
  },
  {
    "id": "okayama-edu-jhs-ri",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "教育学部 学校教育教員養成課程 中学校教育専攻（理系）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "中学校教育専攻 理系 前期",
    "quota": 9,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 50,
    "kyoteRate": 66,
    "bairitsu": 2.2,
    "bairitsuYear": 2026,
    "totalMax": 1350,
    "kyoteMax": 950,
    "nijiMax": 400,
    "kyoteBreakdown": "国200 数200 英200（R160/L40） 地公・理から3科目300 情報50",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い（英語資格活用可）",
    "nijiBreakdown": "数学200・理科200",
    "nijiNote": "数学は数Ⅰ・Ⅱ・A・B・Cまたは数Ⅲまで選択可",
    "results": [
      {
        "year": 2026,
        "min": 867.4,
        "avg": 926.7
      },
      {
        "year": 2025,
        "min": 816.9,
        "avg": 953.98
      }
    ],
    "suitedFor": [
      "2次は数学・理科で勝負したい人",
      "英語を2次で使いたくない人",
      "中学の数学・理科教員志望の人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）",
      "課程全体の2026年度志願倍率は2.5（データブック）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/kyouiku/index.html"
    ]
  },
  {
    "id": "okayama-edu-jhs-art",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "教育学部 学校教育教員養成課程 中学校教育専攻（実技系）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "中学校教育専攻 実技系 前期",
    "quota": 6,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": null,
    "kyoteRate": 68,
    "bairitsu": 1.5,
    "bairitsuYear": 2026,
    "totalMax": 1250,
    "kyoteMax": 850,
    "nijiMax": 400,
    "kyoteBreakdown": "国200 数100 英200（R160/L40） 地公・理から3科目300 情報50",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い（英語資格活用可）",
    "nijiBreakdown": "実技400（音楽・美術・体育から選択）",
    "nijiNote": "2次は実技のみ",
    "results": [
      {
        "year": 2026,
        "min": 859.5,
        "avg": 917.55
      },
      {
        "year": 2025,
        "min": 872,
        "avg": 895.36
      }
    ],
    "suitedFor": [
      "音楽・美術・体育の実技に自信がある人",
      "2次の学科試験を避けたい人",
      "実技系の中学教員を目指す人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）",
      "河合塾のボーダー偏差値は設定なし（共テ得点率のみ）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/kyouiku/index.html"
    ]
  },
  {
    "id": "okayama-edu-sped",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "教育学部 学校教育教員養成課程 特別支援教育専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "特別支援教育専攻 前期",
    "quota": 8,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": null,
    "kyoteRate": 63,
    "bairitsu": 4,
    "bairitsuYear": 2026,
    "totalMax": 1350,
    "kyoteMax": 950,
    "nijiMax": 400,
    "kyoteBreakdown": "国200 数200 英200（R160/L40） 地公・理から3科目300 情報50",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い（英語資格活用可）",
    "nijiBreakdown": "小論文300・調査書100",
    "nijiNote": "2次は小論文と調査書（書類による面接あり）",
    "results": [
      {
        "year": 2026,
        "min": 895.4,
        "avg": 923.56
      },
      {
        "year": 2025,
        "min": 723.3,
        "avg": 807.79
      }
    ],
    "suitedFor": [
      "小論文で考えを表現できる人",
      "共テで幅広く得点できる人",
      "特別支援教育に関心がある人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）",
      "河合塾のボーダー偏差値は設定なし（共テ得点率のみ）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/kyouiku/index.html"
    ]
  },
  {
    "id": "okayama-edu-early",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "教育学部 学校教育教員養成課程 幼児教育専攻",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "幼児教育専攻 前期",
    "quota": 8,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 52.5,
    "kyoteRate": 64,
    "bairitsu": 1.6,
    "bairitsuYear": 2026,
    "totalMax": 1350,
    "kyoteMax": 950,
    "nijiMax": 400,
    "kyoteBreakdown": "国200 数200 英200（R160/L40） 地公・理から3科目300 情報50",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い（英語資格活用可）",
    "nijiBreakdown": "国語・数学・英語・理科から2教科（各200、国語と理科の組合せ不可）または実技400（音楽・美術・体育）",
    "nijiNote": "2次は教科選択型または実技型",
    "results": [
      {
        "year": 2026,
        "min": 843.7,
        "avg": 921.41
      },
      {
        "year": 2025,
        "min": 804.6,
        "avg": 915.68
      }
    ],
    "suitedFor": [
      "2次の教科を自分で選びたい人",
      "実技（音楽等）も活かしたい人",
      "幼稚園教員を目指す人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）",
      "課程全体の2026年度志願倍率は2.5（データブック）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/kyouiku/index.html"
    ]
  },
  {
    "id": "okayama-edu-yogo",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "教育学部 養護教諭養成課程",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "養護教諭養成課程 前期",
    "quota": 14,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": null,
    "kyoteRate": 59,
    "bairitsu": 4.6,
    "bairitsuYear": 2026,
    "totalMax": 1350,
    "kyoteMax": 950,
    "nijiMax": 400,
    "kyoteBreakdown": "国200 数200 英200（R160/L40） 地公・理から3科目300 情報50",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い（英語資格活用可）",
    "nijiBreakdown": "小論文300・調査書100",
    "nijiNote": "2次は小論文と調査書（書類による面接あり）",
    "results": [
      {
        "year": 2026,
        "min": 886.9,
        "avg": 915.49
      },
      {
        "year": 2025,
        "min": 744.3,
        "avg": 884.95
      }
    ],
    "suitedFor": [
      "小論文で考えを表現できる人",
      "共テで幅広く得点できる人",
      "養護教諭（保健室の先生）志望"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は大学データブック2027掲載の2026年度志願倍率（志願者÷募集人員）",
      "2026年度実質倍率3.4（データブック）",
      "河合塾のボーダー偏差値は設定なし（共テ得点率のみ）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/kyouiku/index.html"
    ]
  },
  {
    "id": "okayama-sci-math",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "理学部 数学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "数学科 前期",
    "quota": 17,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 52.5,
    "kyoteRate": 66,
    "bairitsu": 3.6,
    "bairitsuYear": 2026,
    "totalMax": 2350,
    "kyoteMax": 950,
    "nijiMax": 1400,
    "kyoteBreakdown": "国200 数200 英200（R160/L40） 地公100 理200（2科目） 情報50",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い（英語資格活用可）",
    "nijiBreakdown": "数学900・英語100・理科400",
    "nijiNote": "2次比率が約6割",
    "results": [
      {
        "year": 2026,
        "min": 1507.4,
        "avg": 1585.6
      },
      {
        "year": 2025,
        "min": 1433.6,
        "avg": 1601.2
      }
    ],
    "suitedFor": [
      "2次数学で大きく稼げる人",
      "英語の配点が小さい方が有利な人",
      "数学を専門的に学びたい人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は大学データブック2027掲載の2026年度志願倍率（志願者÷募集人員）",
      "2026年度実質倍率3.2（データブック）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/ri/index.html"
    ]
  },
  {
    "id": "okayama-sci-phys",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "理学部 物理学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "物理学科 前期",
    "quota": 29,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 55,
    "kyoteRate": 66,
    "bairitsu": 3.2,
    "bairitsuYear": 2026,
    "totalMax": 2350,
    "kyoteMax": 950,
    "nijiMax": 1400,
    "kyoteBreakdown": "国200 数200 英200（R160/L40） 地公100 理200（2科目） 情報50",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い（英語資格活用可）",
    "nijiBreakdown": "数学600・英語200・理科600（物理400必須＋化学または生物200）",
    "nijiNote": "2次比率が約6割",
    "results": [
      {
        "year": 2026,
        "min": 1432.4,
        "avg": 1536.01
      },
      {
        "year": 2025,
        "min": 1314.6,
        "avg": 1471.04
      }
    ],
    "suitedFor": [
      "2次の物理・数学が得意な人",
      "理科の比重が大きい入試が合う人",
      "物理学を専門的に学びたい人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は大学データブック2027掲載の2026年度志願倍率（志願者÷募集人員）",
      "2026年度実質倍率2.4（データブック）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/ri/index.html"
    ]
  },
  {
    "id": "okayama-sci-chem",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "理学部 化学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "化学科 前期",
    "quota": 26,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 50,
    "kyoteRate": 67,
    "bairitsu": 3.7,
    "bairitsuYear": 2026,
    "totalMax": 2350,
    "kyoteMax": 950,
    "nijiMax": 1400,
    "kyoteBreakdown": "国200 数200 英200（R160/L40） 地公100 理200（2科目） 情報50",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い（英語資格活用可）",
    "nijiBreakdown": "数学400・英語200・理科800（化学必須＋物理または生物）",
    "nijiNote": "2次比率が約6割",
    "results": [
      {
        "year": 2026,
        "min": 1438.8,
        "avg": 1511.26
      },
      {
        "year": 2025,
        "min": 1383.1,
        "avg": 1506.24
      }
    ],
    "suitedFor": [
      "2次の化学で稼げる人",
      "理科2科目の記述が得意な人",
      "化学を専門的に学びたい人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は大学データブック2027掲載の2026年度志願倍率（志願者÷募集人員）",
      "2026年度実質倍率3.0（データブック）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/ri/index.html"
    ]
  },
  {
    "id": "okayama-sci-bio",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "理学部 生物学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "生物学科 前期",
    "quota": 23,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 52.5,
    "kyoteRate": 69,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 2350,
    "kyoteMax": 950,
    "nijiMax": 1400,
    "kyoteBreakdown": "国200 数200 英200（R160/L40） 地公100 理200（2科目） 情報50",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い（英語資格活用可）",
    "nijiBreakdown": "数学300・英語300・理科800",
    "nijiNote": "2次比率が約6割",
    "results": [
      {
        "year": 2026,
        "min": 1407.9,
        "avg": 1510.48
      },
      {
        "year": 2025,
        "min": 1495,
        "avg": 1566.83
      }
    ],
    "suitedFor": [
      "2次の理科で大きく稼げる人",
      "数学より理科・英語が得意な人",
      "生物学を専門的に学びたい人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は大学データブック2027掲載の2026年度志願倍率（志願者÷募集人員）",
      "2026年度実質倍率2.2（データブック）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/ri/index.html"
    ]
  },
  {
    "id": "okayama-sci-earth",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "理学部 地球科学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "地球科学科 前期",
    "quota": 21,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 52.5,
    "kyoteRate": 65,
    "bairitsu": 3.7,
    "bairitsuYear": 2026,
    "totalMax": 2350,
    "kyoteMax": 950,
    "nijiMax": 1400,
    "kyoteBreakdown": "国200 数200 英200（R160/L40） 地公100 理200（2科目） 情報50",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い（英語資格活用可）",
    "nijiBreakdown": "数学400・英語400・理科600",
    "nijiNote": "2次比率が約6割",
    "results": [
      {
        "year": 2026,
        "min": 1378.9,
        "avg": 1432.46
      },
      {
        "year": 2025,
        "min": 1326.7,
        "avg": 1471.83
      }
    ],
    "suitedFor": [
      "数・英・理をバランスよく取れる人",
      "2次の英語も得点源にできる人",
      "地球・惑星科学に関心がある人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は大学データブック2027掲載の2026年度志願倍率（志願者÷募集人員）",
      "2026年度実質倍率3.2（データブック）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/ri/index.html"
    ]
  },
  {
    "id": "okayama-eng-mech",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "工学部 工学科（機械システム系）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "機械システム系 前期",
    "quota": 93,
    "quotaNote": "約93人（マナビジョン 2027年度）",
    "hensachi": 52.5,
    "kyoteRate": 67,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 2250,
    "kyoteMax": 950,
    "nijiMax": 1300,
    "kyoteBreakdown": "国200 数200 英200（R160/L40） 地公100 理200（2科目） 情報50",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い（英語資格活用可）",
    "nijiBreakdown": "数学500（Ⅰ〜Ⅲ・A〜C）・英語300・理科500（2科目）",
    "nijiNote": "共テ・2次とも物理必須",
    "results": [
      {
        "year": 2026,
        "min": 1339.3,
        "avg": 1429.64
      },
      {
        "year": 2025,
        "min": 1313.1,
        "avg": 1431.69
      }
    ],
    "suitedFor": [
      "2次の数学・物理で逆転したい人",
      "2次比率が高い入試が得意な人",
      "機械・ロボット系に興味がある人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は大学データブック2027掲載の2026年度志願倍率（志願者÷募集人員）",
      "2026年度実質倍率2.3（データブック）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/kou/index.html"
    ]
  },
  {
    "id": "okayama-eng-env",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "工学部 工学科（環境・社会基盤系）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "環境・社会基盤系 前期",
    "quota": 56,
    "quotaNote": "約56人（マナビジョン 2027年度）",
    "hensachi": 52.5,
    "kyoteRate": 67,
    "bairitsu": 3.2,
    "bairitsuYear": 2026,
    "totalMax": 2250,
    "kyoteMax": 950,
    "nijiMax": 1300,
    "kyoteBreakdown": "国200 数200 英200（R160/L40） 地公100 理200（2科目） 情報50",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い（英語資格活用可）",
    "nijiBreakdown": "数学500（Ⅰ〜Ⅲ・A〜C）・英語300・理科500（2科目）",
    "nijiNote": "",
    "results": [
      {
        "year": 2026,
        "min": 1371.6,
        "avg": 1454.06
      },
      {
        "year": 2025,
        "min": 1347.1,
        "avg": 1451.59
      }
    ],
    "suitedFor": [
      "2次の数学・理科で稼げる人",
      "理科の科目選択の自由度が欲しい人",
      "まちづくり・環境に関心がある人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は大学データブック2027掲載の2026年度志願倍率（志願者÷募集人員）",
      "2026年度実質倍率2.9（データブック）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/kou/index.html"
    ]
  },
  {
    "id": "okayama-eng-chembio",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "工学部 工学科（化学・生命系）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "化学・生命系 前期",
    "quota": 113,
    "quotaNote": "約113人（マナビジョン 2027年度）",
    "hensachi": 52.5,
    "kyoteRate": 68,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 2250,
    "kyoteMax": 950,
    "nijiMax": 1300,
    "kyoteBreakdown": "国200 数200 英200（R160/L40） 地公100 理200（2科目） 情報50",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い（英語資格活用可）",
    "nijiBreakdown": "数学500（Ⅰ〜Ⅲ・A〜C）・英語300・理科500（2科目）",
    "nijiNote": "",
    "results": [
      {
        "year": 2026,
        "min": 1331.6,
        "avg": 1419.9
      },
      {
        "year": 2025,
        "min": 1302.9,
        "avg": 1398.62
      }
    ],
    "suitedFor": [
      "2次の化学・数学が得意な人",
      "2次比率が高い入試が得意な人",
      "化学・バイオ系に関心がある人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は大学データブック2027掲載の2026年度志願倍率（志願者÷募集人員）",
      "2026年度実質倍率2.2（データブック）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/kou/index.html"
    ]
  },
  {
    "id": "okayama-eng-adv",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "工学部 工学科（情報工学先進コース）",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "情報工学先進コース 前期",
    "quota": 40,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 52.5,
    "kyoteRate": 70,
    "bairitsu": 1.7,
    "bairitsuYear": 2026,
    "totalMax": 2250,
    "kyoteMax": 950,
    "nijiMax": 1300,
    "kyoteBreakdown": "国200 数200 英200（R160/L40） 地公100 理200（2科目） 情報50",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い（英語資格活用可）",
    "nijiBreakdown": "数学500（Ⅰ〜Ⅲ・A〜C）・英語300・理科500（2科目）",
    "nijiNote": "",
    "results": [
      {
        "year": 2026,
        "min": 1331.8,
        "avg": 1453.3
      },
      {
        "year": 2025,
        "min": 1297,
        "avg": 1395.47
      }
    ],
    "suitedFor": [
      "2次の数学・理科で逆転したい人",
      "情報工学を先端的に学びたい人",
      "2次比率が高い入試が得意な人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）",
      "データブックでは本コースの2026年度志願倍率を確認できず"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/kou/index.html"
    ]
  },
  {
    "id": "okayama-agr",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "農学部 農学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "農学科 前期",
    "quota": 100,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 52.5,
    "kyoteRate": 68,
    "bairitsu": 1.9,
    "bairitsuYear": 2026,
    "totalMax": 1075,
    "kyoteMax": 475,
    "nijiMax": 600,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公50 理100（2科目） 情報25",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い（英語資格活用可）",
    "nijiBreakdown": "数学200（Ⅰ〜Ⅲ・A〜C）・英語200・理科200（2科目）",
    "nijiNote": "2次比率が約56%",
    "results": [
      {
        "year": 2026,
        "min": 620.1,
        "avg": 673.68
      },
      {
        "year": 2025,
        "min": 642.7,
        "avg": 684.96
      }
    ],
    "suitedFor": [
      "2次の数・英・理で勝負したい人",
      "共テがやや苦手でも2次で挽回したい人",
      "農学・生物生産に関心がある人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は大学データブック2027掲載の2026年度志願倍率（志願者÷募集人員）",
      "2026年度実質倍率1.7（データブック）",
      "2025年度は総合農業科学科としての実施（2026年度より農学科）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/nou/index.html"
    ]
  },
  {
    "id": "okayama-hs-nurs-bun",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "医学部 保健学科 看護学専攻（文系）",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "看護学専攻 文系 前期",
    "quota": 53,
    "quotaNote": "看護学専攻は文系・理系合わせて53人（マナビジョン 2027年度）",
    "hensachi": 52.5,
    "kyoteRate": 65,
    "bairitsu": 2.3,
    "bairitsuYear": 2026,
    "totalMax": 1075,
    "kyoteMax": 775,
    "nijiMax": 300,
    "kyoteBreakdown": "国200 数150 英200（R160/L40） 地公100 理100 情報25",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い（英語資格活用可）",
    "nijiBreakdown": "英語200・面接100",
    "nijiNote": "2次は英語と面接",
    "results": [
      {
        "year": 2026,
        "min": 729.6,
        "avg": 767.94
      },
      {
        "year": 2025,
        "min": 749.2,
        "avg": 790.04
      }
    ],
    "suitedFor": [
      "共テ国語・英語で稼げる人",
      "面接で看護への思いを話せる人",
      "2次は英語1教科で受けたい人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は大学データブック2027掲載の看護学専攻（文系・理系計）の2026年度志願倍率",
      "2026年度実質倍率1.8（データブック、専攻計）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/i/index.html"
    ]
  },
  {
    "id": "okayama-hs-nurs-ri",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "医学部 保健学科 看護学専攻（理系）",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "看護学専攻 理系 前期",
    "quota": 53,
    "quotaNote": "看護学専攻は文系・理系合わせて53人（マナビジョン 2027年度）",
    "hensachi": 50,
    "kyoteRate": 64,
    "bairitsu": 2.3,
    "bairitsuYear": 2026,
    "totalMax": 1075,
    "kyoteMax": 775,
    "nijiMax": 300,
    "kyoteBreakdown": "国100 数200 英200（R160/L40） 地公50 理200（2科目） 情報25",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い（英語資格活用可）",
    "nijiBreakdown": "英語200・面接100",
    "nijiNote": "2次は英語と面接",
    "results": [
      {
        "year": 2026,
        "min": 719.55,
        "avg": 753.65
      },
      {
        "year": 2025,
        "min": 745.1,
        "avg": 782.01
      }
    ],
    "suitedFor": [
      "共テ数学・理科で稼げる人",
      "面接で看護への思いを話せる人",
      "2次は英語1教科で受けたい人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は大学データブック2027掲載の看護学専攻（文系・理系計）の2026年度志願倍率",
      "2026年度実質倍率1.8（データブック、専攻計）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/i/index.html"
    ]
  },
  {
    "id": "okayama-hs-rad",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "医学部 保健学科 放射線技術科学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "放射線技術科学専攻 前期",
    "quota": 27,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 52.5,
    "kyoteRate": 68,
    "bairitsu": 1.9,
    "bairitsuYear": 2026,
    "totalMax": 1500,
    "kyoteMax": 900,
    "nijiMax": 600,
    "kyoteBreakdown": "国200 数200 英200（R160/L40） 地公50 理200（物理必須） 情報50",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い（英語資格活用可）",
    "nijiBreakdown": "数学200・英語200・理科200（物理）・面接",
    "nijiNote": "面接あり（配点の掲載なし）",
    "results": [
      {
        "year": 2026,
        "min": 814.7,
        "avg": 934.24
      },
      {
        "year": 2025,
        "min": 938.6,
        "avg": 993.48
      }
    ],
    "suitedFor": [
      "物理・数学が得意な人",
      "共テで幅広く得点できる人",
      "医療機器・画像診断に関心がある人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は大学データブック2027掲載の2026年度志願倍率（志願者÷募集人員）",
      "2026年度実質倍率1.4（データブック）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/i/index.html"
    ]
  },
  {
    "id": "okayama-hs-lab",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "医学部 保健学科 検査技術科学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "検査技術科学専攻 前期",
    "quota": 28,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 52.5,
    "kyoteRate": 68,
    "bairitsu": 3.2,
    "bairitsuYear": 2026,
    "totalMax": 1200,
    "kyoteMax": 800,
    "nijiMax": 400,
    "kyoteBreakdown": "国100 数200 英200（R160/L40） 地公50 理200（2科目） 情報50",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い（英語資格活用可）",
    "nijiBreakdown": "数学・英語・理科（各200）から2教科・面接",
    "nijiNote": "受験教科数2・計400点（組合せは要項で確認）、面接は配点の掲載なし",
    "results": [
      {
        "year": 2026,
        "min": 773,
        "avg": 800.64
      },
      {
        "year": 2025,
        "min": 789.3,
        "avg": 829.15
      }
    ],
    "suitedFor": [
      "共テ数学・英語で稼げる人",
      "2次の教科を選びたい人",
      "臨床検査技師を目指す人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は大学データブック2027掲載の2026年度志願倍率（志願者÷募集人員）",
      "2026年度実質倍率2.7（データブック）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/i/index.html"
    ]
  },
  {
    "id": "okayama-pharm-sci",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "薬学部 創薬科学科（4年制）",
    "category": "薬",
    "isMedical": false,
    "quotaLabel": "創薬科学科 前期",
    "quota": 26,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 55,
    "kyoteRate": 73,
    "bairitsu": 2.3,
    "bairitsuYear": 2026,
    "totalMax": 1750,
    "kyoteMax": 950,
    "nijiMax": 800,
    "kyoteBreakdown": "国200 数200 英200（R160/L40） 地公100 理200（化学必須＋1） 情報50",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い（英語資格活用可）",
    "nijiBreakdown": "数学200・英語200・理科400（化学必須＋物理または生物）",
    "nijiNote": "面接なし（面接は薬学科のみ）",
    "results": [
      {
        "year": 2026,
        "min": 1117.2,
        "avg": 1180.11
      },
      {
        "year": 2025,
        "min": 1183,
        "avg": 1246.69
      }
    ],
    "suitedFor": [
      "2次の化学で稼げる人",
      "創薬・研究職を目指す人",
      "面接なしで薬学部を受けたい人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は大学データブック2027掲載の2026年度志願倍率（志願者÷募集人員）",
      "2026年度実質倍率1.4（データブック）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/yaku/index.html"
    ]
  },
  {
    "id": "okayama-law",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "法学部 法学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "法学科 前期",
    "quota": 153,
    "quotaNote": "マナビジョン 2027年度",
    "hensachi": 55,
    "kyoteRate": 71,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 1725,
    "kyoteMax": 925,
    "nijiMax": 800,
    "kyoteBreakdown": "国200 数200 英200（R160/L40） 地公200（2科目） 理100 情報25",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い",
    "nijiBreakdown": "国語400・英語400",
    "nijiNote": "数学なし",
    "results": [
      {
        "year": 2026,
        "min": 1155.2,
        "avg": 1213.25
      },
      {
        "year": 2025,
        "min": 1124.8,
        "avg": 1185.52
      }
    ],
    "suitedFor": [
      "2次は国語と英語で勝負したい人",
      "数学を2次で使いたくない文系",
      "共テ地公2科目が得意な人"
    ],
    "footnotes": [
      "倍率は大学データブック2027掲載の2026年度志願倍率（志願者÷募集人員）。合格最低点・平均点はKei-Net掲載値",
      "2026年度実質倍率2.3（データブック）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/hou/"
    ]
  },
  {
    "id": "okayama-eng-info",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "工学部 工学科（情報・電気・数理データサイエンス系）",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "情報・電気・数理DS系 前期",
    "quota": 143,
    "quotaNote": "約143人（マナビジョン 2027年度）",
    "hensachi": 52.5,
    "kyoteRate": 69,
    "bairitsu": 2.2,
    "bairitsuYear": 2026,
    "totalMax": 2250,
    "kyoteMax": 950,
    "nijiMax": 1300,
    "kyoteBreakdown": "国200 数200 英200（R160/L40） 地公100 理200（2科目） 情報50",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い",
    "nijiBreakdown": "数学500（Ⅰ〜Ⅲ・A〜C）・英語300・理科500（2科目）",
    "nijiNote": "",
    "results": [
      {
        "year": 2026,
        "min": 1336.2,
        "avg": 1438.86
      },
      {
        "year": 2025,
        "min": 1309.3,
        "avg": 1444.4
      }
    ],
    "suitedFor": [
      "2次の数学・理科で逆転したい人",
      "2次比率が高い入試が得意な人",
      "情報・電気系を幅広く学びたい人"
    ],
    "footnotes": [
      "倍率は大学データブック2027掲載の2026年度志願倍率（志願者÷募集人員）。合格最低点・平均点はKei-Net掲載値",
      "志願倍率は工学部各系の募集人員目安から算出した目安値",
      "2026年度実質倍率2.0（データブック）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/kou/"
    ]
  },
  {
    "id": "okayama-med",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "医学部 医学科",
    "category": "医",
    "isMedical": true,
    "quotaLabel": "医学科 前期",
    "quota": 94,
    "quotaNote": "マナビジョン 2027年度",
    "hensachi": 65,
    "kyoteRate": 84,
    "bairitsu": 3.1,
    "bairitsuYear": 2026,
    "totalMax": 1650,
    "kyoteMax": 550,
    "nijiMax": 1100,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公100 理100（2科目） 情報50",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い",
    "nijiBreakdown": "数学400・英語400・理科300（2科目）・面接（配点記載なし）",
    "nijiNote": "面接は必須だが配点の掲載なし",
    "results": [
      {
        "year": 2026,
        "min": 1292.5,
        "avg": 1342.99
      },
      {
        "year": 2025,
        "min": 1298.8,
        "avg": 1374.18
      }
    ],
    "suitedFor": [
      "2次の数学・英語で高得点を狙える人",
      "共テ圧縮配点で2次重視が合う人",
      "面接にも誠実に備えられる人"
    ],
    "footnotes": [
      "2段階選抜あり（基準は要項で要確認）",
      "2次が総合の約3分の2を占める",
      "倍率は大学データブック2027掲載の2026年度志願倍率（志願者÷募集人員）。合格最低点・平均点はKei-Net掲載値",
      "2026年度実質倍率2.7（データブック）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/i/"
    ]
  },
  {
    "id": "okayama-dent",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "歯学部 歯学科",
    "category": "歯",
    "isMedical": false,
    "quotaLabel": "歯学科 前期",
    "quota": 32,
    "quotaNote": "マナビジョン 2027年度",
    "hensachi": 57.5,
    "kyoteRate": 73,
    "bairitsu": 3.7,
    "bairitsuYear": 2026,
    "totalMax": 1750,
    "kyoteMax": 950,
    "nijiMax": 800,
    "kyoteBreakdown": "国200 数200 英200（R160/L40） 地公・理から3科目300 情報50",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い",
    "nijiBreakdown": "数学200・英語200・理科200（2科目）・面接200",
    "nijiNote": "面接200点",
    "results": [
      {
        "year": 2026,
        "min": 1230.7,
        "avg": 1278.97
      },
      {
        "year": 2025,
        "min": 1211.6,
        "avg": 1268.08
      }
    ],
    "suitedFor": [
      "共テで幅広く高得点を取れる人",
      "面接での配点も活かしたい人",
      "歯科医療に明確な志望がある人"
    ],
    "footnotes": [
      "合格最低点・平均点は満点1730（共テ930＋2次800）の旧配点スケール。2027年度は共テ950で満点1750のため直接比較は参考程度",
      "倍率は大学データブック2027掲載の2026年度志願倍率（志願者÷募集人員）。合格最低点・平均点はKei-Net掲載値",
      "2026年度実質倍率3.0（データブック）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "unverified"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/shi/"
    ]
  },
  {
    "id": "okayama-pharm",
    "univ": "岡山大学",
    "univShort": "岡山大",
    "faculty": "薬学部 薬学科（6年制）",
    "category": "薬",
    "isMedical": false,
    "quotaLabel": "薬学科 前期",
    "quota": 28,
    "quotaNote": "マナビジョン 2027年度",
    "hensachi": 57.5,
    "kyoteRate": 76,
    "bairitsu": 3.9,
    "bairitsuYear": 2026,
    "totalMax": 1750,
    "kyoteMax": 950,
    "nijiMax": 800,
    "kyoteBreakdown": "国200 数200 英200（R160/L40） 地公100 理200（化学必須＋1） 情報50",
    "kyoteNote": "CEFR C1以上は共テ英語を満点扱い",
    "nijiBreakdown": "数学200・英語200・理科400（化学必須＋1科目）・面接",
    "nijiNote": "面接は必須だが配点の掲載なし",
    "results": [
      {
        "year": 2026,
        "min": 1253.3,
        "avg": 1313.4
      },
      {
        "year": 2025,
        "min": 1260.7,
        "avg": 1333
      }
    ],
    "suitedFor": [
      "2次の理科（化学）が得意な人",
      "共テでも高得点を安定させられる人",
      "臨床薬剤師を目指す人"
    ],
    "footnotes": [
      "倍率は大学データブック2027掲載の2026年度志願倍率（志願者÷募集人員）。合格最低点・平均点はKei-Net掲載値",
      "2026年度実質倍率2.7（データブック）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1355/general/border_rate",
      "https://search.keinet.ne.jp/1355/general/exam_result",
      "https://www.okayama-u.ac.jp/user/st/nyushika/2027/pdf/databook2027",
      "https://manabi.benesse.ne.jp/daigaku/school/1375/nyushi/yaku/"
    ]
  },
  {
    "id": "kanazawa-bun-ikkatsu",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "文系一括入試（人間社会学域等）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "文系一括 前期",
    "quota": 68,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 55,
    "kyoteRate": 79,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 1000,
    "kyoteMax": 400,
    "nijiMax": 600,
    "kyoteBreakdown": "国100 英200（R100/L100） 地公・数・理から2教科200",
    "kyoteNote": "共テは4教科型",
    "nijiBreakdown": "英語200・総合問題400",
    "nijiNote": "2次は英語と総合問題",
    "results": [
      {
        "year": 2026,
        "min": 705,
        "avg": 746.2
      },
      {
        "year": 2025,
        "min": 714.5,
        "avg": 756.6
      }
    ],
    "suitedFor": [
      "英語と総合問題で勝負したい人",
      "共テの受験教科を絞りたい人",
      "入学後に専門を決めたい文系"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "2026年度の合格最低点・平均点は大学公表の前期入試成績（総合点）、2025年度はKei-Net掲載値",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）",
      "入学後の学類選択の方法は要項で要確認"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/bunkeiikkatsu/index.html"
    ]
  },
  {
    "id": "kanazawa-hum",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "人間社会学域 人文学類",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "人文学類 前期",
    "quota": 115,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 55,
    "kyoteRate": 68,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 1325,
    "kyoteMax": 525,
    "nijiMax": 800,
    "kyoteBreakdown": "国100 数100 英100 地公150（2科目） 理50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "国語300・英語300・総合問題200",
    "nijiNote": "2次国語記述あり・2次比率が約6割",
    "results": [
      {
        "year": 2026,
        "min": 897,
        "avg": 950.2
      },
      {
        "year": 2025,
        "min": 858.3,
        "avg": 916.2
      }
    ],
    "suitedFor": [
      "2次の国語・英語記述が得意な人",
      "総合問題で思考力を示せる人",
      "共テ失点を2次で挽回したい人"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "2026年度の合格最低点・平均点は大学公表の前期入試成績（総合点）、2025年度はKei-Net掲載値",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/ningenshakai/index.html"
    ]
  },
  {
    "id": "kanazawa-edu-a",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "人間社会学域 学校教育学類（パターンA）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学校教育学類 パターンA 前期",
    "quota": 56,
    "quotaNote": "パターンA・B合わせて56人（マナビジョン 2027年度）",
    "hensachi": 50,
    "kyoteRate": 63,
    "bairitsu": 1.2,
    "bairitsuYear": 2026,
    "totalMax": 1000,
    "kyoteMax": 400,
    "nijiMax": 600,
    "kyoteBreakdown": "国100 数50 英50 地公100（2科目） 理50 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "国語200・英語200・数学／理科／総合問題から1つ200",
    "nijiNote": "国語・英語必須の文系型",
    "results": [
      {
        "year": 2026,
        "min": 602.8,
        "avg": 669.9
      },
      {
        "year": 2025,
        "min": 636.2,
        "avg": 690.1
      }
    ],
    "suitedFor": [
      "国語・英語の記述が得意な人",
      "3教科目を選べる方がいい人",
      "教員を目指す文系の人"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "合格最低点・平均点はパターンA・B合算の値（2026年度は大学公表、2025年度はKei-Net）",
      "倍率はKei-Net掲載の2026年度実質倍率（パターンA・B合算）",
      "共同教員養成課程（富山大学と共同）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/ningenshakai/index.html"
    ]
  },
  {
    "id": "kanazawa-edu-b",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "人間社会学域 学校教育学類（パターンB）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学校教育学類 パターンB 前期",
    "quota": 56,
    "quotaNote": "パターンA・B合わせて56人（マナビジョン 2027年度）",
    "hensachi": 50,
    "kyoteRate": 62,
    "bairitsu": 1.2,
    "bairitsuYear": 2026,
    "totalMax": 1000,
    "kyoteMax": 400,
    "nijiMax": 600,
    "kyoteBreakdown": "国100 数50 英50 地公50 理100（2科目） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学200・英語200・国語／理科／総合問題から1つ200",
    "nijiNote": "数学・英語必須の理系型（選択の詳細は要項で確認）",
    "results": [
      {
        "year": 2026,
        "min": 602.8,
        "avg": 669.9
      },
      {
        "year": 2025,
        "min": 636.2,
        "avg": 690.1
      }
    ],
    "suitedFor": [
      "2次数学で得点できる人",
      "共テ理科2科目が得意な人",
      "数学・理科の教員を目指す人"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "合格最低点・平均点はパターンA・B合算の値（2026年度は大学公表、2025年度はKei-Net）",
      "倍率はKei-Net掲載の2026年度実質倍率（パターンA・B合算）",
      "共同教員養成課程（富山大学と共同）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/ningenshakai/index.html"
    ]
  },
  {
    "id": "kanazawa-regional",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "人間社会学域 地域創造学類",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "地域創造学類 前期",
    "quota": 56,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 55,
    "kyoteRate": 68,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 1000,
    "kyoteMax": 400,
    "nijiMax": 600,
    "kyoteBreakdown": "国40 数40 英30 地公・理から3科目270 情報20",
    "kyoteNote": "地歴公民・理科の比重が大きい",
    "nijiBreakdown": "英語200・国語＋数学400（国語傾斜：国300・数100／数学傾斜：国100・数300）",
    "nijiNote": "2次は国語傾斜か数学傾斜を選択",
    "results": [
      {
        "year": 2026,
        "min": 662.5,
        "avg": 706.3
      },
      {
        "year": 2025,
        "min": 631.2,
        "avg": 683.2
      }
    ],
    "suitedFor": [
      "共テ地歴・理科で稼げる人",
      "国語か数学の得意な方で勝負したい人",
      "地域づくりに関心がある人"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "2026年度の合格最低点・平均点は大学公表の前期入試成績（総合点）、2025年度はKei-Net掲載値",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/ningenshakai/index.html"
    ]
  },
  {
    "id": "kanazawa-intl",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "人間社会学域 国際学類",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "国際学類 前期",
    "quota": 51,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 52.5,
    "kyoteRate": 65,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 2850,
    "kyoteMax": 1050,
    "nijiMax": 1800,
    "kyoteBreakdown": "国200 数200 英200 地公300（2科目） 理100 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "国語600・英語600・数学または総合問題600",
    "nijiNote": "2次比率が約63%",
    "results": [
      {
        "year": 2026,
        "min": 1852.5,
        "avg": 1966.5
      },
      {
        "year": 2025,
        "min": 1822.5,
        "avg": 1993.1
      }
    ],
    "suitedFor": [
      "2次の英語・国語で稼げる人",
      "数学か総合問題を選びたい人",
      "国際的な分野に関心がある人"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "2026年度の合格最低点・平均点は大学公表の前期入試成績（総合点）、2025年度はKei-Net掲載値",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/ningenshakai/index.html"
    ]
  },
  {
    "id": "kanazawa-ri-ikkatsu",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "理系一括入試（理工学域等）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "理系一括 前期",
    "quota": 78,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 70,
    "bairitsu": 4.9,
    "bairitsuYear": 2026,
    "totalMax": 1000,
    "kyoteMax": 400,
    "nijiMax": 600,
    "kyoteBreakdown": "数200 英200（R100/L100）",
    "kyoteNote": "共テは数学・英語の2教科型",
    "nijiBreakdown": "理科600（物理または化学から1科目）",
    "nijiNote": "2次は理科1科目のみ",
    "results": [
      {
        "year": 2026,
        "min": 716,
        "avg": 762.3
      },
      {
        "year": 2025,
        "min": 697,
        "avg": 758.5
      }
    ],
    "suitedFor": [
      "物理か化学1科目に自信がある人",
      "共テ数学・英語で稼げる人",
      "入学後に専門を決めたい理系"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "2026年度の合格最低点・平均点は大学公表の前期入試成績（総合点）、2025年度はKei-Net掲載値",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）",
      "入学後の学類選択の方法は要項で要確認"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/rikeiikkatsu/index.html"
    ]
  },
  {
    "id": "kanazawa-mp",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "理工学域 数物科学類",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "数物科学類 前期",
    "quota": 62,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 52.5,
    "kyoteRate": 63,
    "bairitsu": 1.4,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "国200 数200 英200（R100/L100） 地公100 理200（2科目） 情報50",
    "kyoteNote": "共テ理科は物・化・生・地から2科目",
    "nijiBreakdown": "数学600・英語400・理科500（物理または化学）",
    "nijiNote": "2次比率が約61%",
    "results": [
      {
        "year": 2026,
        "min": 1469,
        "avg": 1617.4
      },
      {
        "year": 2025,
        "min": 1573.5,
        "avg": 1708.8
      }
    ],
    "suitedFor": [
      "2次数学で大きく稼げる人",
      "物理か化学の記述が得意な人",
      "数学・物理を深く学びたい人"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "2026年度の合格最低点・平均点は大学公表の前期入試成績（総合点）、2025年度はKei-Net掲載値",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/rikougakuiki/index.html"
    ]
  },
  {
    "id": "kanazawa-chem",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "理工学域 物質化学類",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "物質化学類 前期",
    "quota": 63,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 52.5,
    "kyoteRate": 65,
    "bairitsu": 2,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "国200 数200 英200（R100/L100） 地公100 理200（2科目） 情報50",
    "kyoteNote": "共テ理科は物理・化学必須",
    "nijiBreakdown": "数学500・英語500・理科500（化学）",
    "nijiNote": "2次比率が約61%",
    "results": [
      {
        "year": 2026,
        "min": 1490.5,
        "avg": 1628.6
      },
      {
        "year": 2025,
        "min": 1470.5,
        "avg": 1648.2
      }
    ],
    "suitedFor": [
      "2次の化学が得意な人",
      "数・英・理を均等に取れる人",
      "化学・材料に関心がある人"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "2026年度の合格最低点・平均点は大学公表の前期入試成績（総合点）、2025年度はKei-Net掲載値",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/rikougakuiki/index.html"
    ]
  },
  {
    "id": "kanazawa-mech",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "理工学域 機械工学類",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "機械工学類 前期",
    "quota": 54,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 50,
    "kyoteRate": 64,
    "bairitsu": null,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "国200 数200 英200（R100/L100） 地公100 理200（2科目） 情報50",
    "kyoteNote": "共テ理科は物理・化学必須",
    "nijiBreakdown": "数学600・英語450・理科450（物理）",
    "nijiNote": "2次比率が約61%",
    "results": [
      {
        "year": 2026,
        "min": 1445,
        "avg": 1576.2
      },
      {
        "year": 2025,
        "min": 1420,
        "avg": 1576.8
      }
    ],
    "suitedFor": [
      "2次の数学・物理で勝負したい人",
      "2次比率が高い入試が得意な人",
      "機械・ものづくりに関心がある人"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "2026年度の合格最低点・平均点は大学公表の前期入試成績（総合点）、2025年度はKei-Net掲載値",
      "倍率は機械工・フロンティア工・電子情報通信の3学類合算で公表（2026年度実質1.7）のため個別値なし"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/rikougakuiki/index.html"
    ]
  },
  {
    "id": "kanazawa-frontier",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "理工学域 フロンティア工学類",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "フロンティア工学類 前期",
    "quota": 77,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 50,
    "kyoteRate": 64,
    "bairitsu": null,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "国200 数200 英200（R100/L100） 地公100 理200（2科目） 情報50",
    "kyoteNote": "共テ理科は物理・化学必須",
    "nijiBreakdown": "数学600・英語450・理科450（物理）",
    "nijiNote": "2次比率が約61%",
    "results": [
      {
        "year": 2026,
        "min": 1451.4,
        "avg": 1572.5
      },
      {
        "year": 2025,
        "min": 1477,
        "avg": 1638.6
      }
    ],
    "suitedFor": [
      "2次の数学・物理で勝負したい人",
      "分野横断的な工学を学びたい人",
      "2次比率が高い入試が得意な人"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "2026年度の合格最低点・平均点は大学公表の前期入試成績（総合点）、2025年度はKei-Net掲載値",
      "倍率は機械工・フロンティア工・電子情報通信の3学類合算で公表（2026年度実質1.7）のため個別値なし"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/rikougakuiki/index.html"
    ]
  },
  {
    "id": "kanazawa-civil",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "理工学域 地球社会基盤学類",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "地球社会基盤学類 前期",
    "quota": 67,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 50,
    "kyoteRate": 62,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "国200 数200 英200（R100/L100） 地公100 理200（2科目） 情報50",
    "kyoteNote": "共テ理科は物理必須＋1科目",
    "nijiBreakdown": "数学500・英語500・理科500（物理・化学・生物から1）",
    "nijiNote": "2次比率が約61%",
    "results": [
      {
        "year": 2026,
        "min": 1463.5,
        "avg": 1574.8
      },
      {
        "year": 2025,
        "min": 1497.5,
        "avg": 1643.2
      }
    ],
    "suitedFor": [
      "2次の英語も得点源にできる人",
      "理科1科目を選んで受けたい人",
      "防災・インフラに関心がある人"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "2026年度の合格最低点・平均点は大学公表の前期入試成績（総合点）、2025年度はKei-Net掲載値",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/rikougakuiki/index.html"
    ]
  },
  {
    "id": "kanazawa-bio",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "理工学域 生命理工学類",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "生命理工学類 前期",
    "quota": 45,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 52.5,
    "kyoteRate": 67,
    "bairitsu": 1.9,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "国200 数200 英200（R100/L100） 地公100 理200（2科目） 情報50",
    "kyoteNote": "共テ理科は物・化・生から2科目",
    "nijiBreakdown": "数学500・英語500・理科500（物理・化学・生物から1）",
    "nijiNote": "2次比率が約61%",
    "results": [
      {
        "year": 2026,
        "min": 1508.5,
        "avg": 1617.6
      },
      {
        "year": 2025,
        "min": 1545.5,
        "avg": 1695
      }
    ],
    "suitedFor": [
      "2次で生物も選べる方がいい人",
      "数・英・理を均等に取れる人",
      "生命科学・バイオに関心がある人"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "2026年度の合格最低点・平均点は大学公表の前期入試成績（総合点）、2025年度はKei-Net掲載値",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/rikougakuiki/index.html"
    ]
  },
  {
    "id": "kanazawa-medsci",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "医薬保健学域 医薬科学類",
    "category": "薬",
    "isMedical": false,
    "quotaLabel": "医薬科学類 前期",
    "quota": 26,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 55,
    "kyoteRate": 71,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 2000,
    "kyoteMax": 800,
    "nijiMax": 1200,
    "kyoteBreakdown": "国100 数200 英200（R100/L100） 地公50 理200（2科目） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学300・英語300・理科600（2科目）",
    "nijiNote": "2次理科の比重が大きい",
    "results": [
      {
        "year": 2026,
        "min": 1298,
        "avg": 1360.9
      },
      {
        "year": 2025,
        "min": 1307.5,
        "avg": 1413.2
      }
    ],
    "suitedFor": [
      "2次理科2科目で稼げる人",
      "創薬・生命科学の研究志望の人",
      "共テ国語の比重を抑えたい人"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "2026年度の合格最低点・平均点は大学公表の前期入試成績（総合点）、2025年度はKei-Net掲載値",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/iyakuhoken/index.html"
    ]
  },
  {
    "id": "kanazawa-hs-nurs",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "医薬保健学域 保健学類 看護学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "看護学専攻 前期",
    "quota": 50,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 50,
    "kyoteRate": 59,
    "bairitsu": 1.9,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "国200 数200 英200（R100/L100） 地公100 理200（2科目） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学400（Ⅰ・Ⅱ・A・B・C）・英語600・理科500（1科目）",
    "nijiNote": "2次英語の配点が大きい",
    "results": [
      {
        "year": 2026,
        "min": 1457.3,
        "avg": 1576
      },
      {
        "year": 2025,
        "min": 1405.7,
        "avg": 1596.9
      }
    ],
    "suitedFor": [
      "2次英語で稼げる人",
      "数Ⅲなしで受けたい人",
      "看護職を目指す人"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "2026年度の合格最低点・平均点は大学公表の前期入試成績（総合点）、2025年度はKei-Net掲載値",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/iyakuhoken/index.html"
    ]
  },
  {
    "id": "kanazawa-hs-rad",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "医薬保健学域 保健学類 診療放射線技術学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "診療放射線技術学専攻 前期",
    "quota": 34,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 50,
    "kyoteRate": 65,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 1950,
    "kyoteMax": 750,
    "nijiMax": 1200,
    "kyoteBreakdown": "国50 数200 英200（R100/L100） 地公50 理200（2科目） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学450・英語300・理科450（物理または化学）",
    "nijiNote": "共テ国語は50点に圧縮",
    "results": [
      {
        "year": 2026,
        "min": 1173,
        "avg": 1258.2
      },
      {
        "year": 2025,
        "min": 1268.8,
        "avg": 1366.5
      }
    ],
    "suitedFor": [
      "数学・物理が得意な人",
      "国語が苦手な理系の人",
      "医療画像・放射線に関心がある人"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "2026年度の合格最低点・平均点は大学公表の前期入試成績（総合点）、2025年度はKei-Net掲載値",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/iyakuhoken/index.html"
    ]
  },
  {
    "id": "kanazawa-hs-lab",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "医薬保健学域 保健学類 医療検査技術学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "医療検査技術学専攻 前期",
    "quota": 30,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 52.5,
    "kyoteRate": 63,
    "bairitsu": 1.9,
    "bairitsuYear": 2026,
    "totalMax": 2550,
    "kyoteMax": 950,
    "nijiMax": 1600,
    "kyoteBreakdown": "国200 数200 英200（R100/L100） 地公100 理200（2科目） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学400・英語400・理科800（1科目）",
    "nijiNote": "2次理科1科目の比重が大きい",
    "results": [
      {
        "year": 2026,
        "min": 1472.2,
        "avg": 1592.3
      },
      {
        "year": 2025,
        "min": 1493.2,
        "avg": 1656
      }
    ],
    "suitedFor": [
      "2次理科1科目で大きく稼げる人",
      "数・英もバランスよく取れる人",
      "臨床検査技師を目指す人"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "2026年度の合格最低点・平均点は大学公表の前期入試成績（総合点）、2025年度はKei-Net掲載値",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）",
      "2025年度は検査技術科学専攻としての実施"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/iyakuhoken/index.html"
    ]
  },
  {
    "id": "kanazawa-hs-pt",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "医薬保健学域 保健学類 理学療法学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "理学療法学・作業療法学専攻 前期",
    "quota": 20,
    "quotaNote": "理学療法学・作業療法学専攻 合同で20人（マナビジョン 2027年度）",
    "hensachi": 47.5,
    "kyoteRate": 62,
    "bairitsu": null,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "国200 数200 英200（R100/L100） 地公100 理200（2科目） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "英語500・理科1000（1科目）",
    "nijiNote": "2次数学なし・理科の比重が非常に大きい",
    "results": [
      {
        "year": 2026,
        "min": 1621.3,
        "avg": 1669
      },
      {
        "year": 2025,
        "min": 1607.8,
        "avg": 1677
      }
    ],
    "suitedFor": [
      "2次理科1科目に自信がある人",
      "2次で数学を使いたくない人",
      "理学療法士を目指す人"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "2026年度の合格最低点・平均点は大学公表の前期入試成績（総合点）、2025年度はKei-Net掲載値",
      "倍率は理学療法学・作業療法学専攻の合算で公表（2026年度実質2.3）のため個別値なし",
      "ボーダーは河合塾が両専攻合同で設定",
      "合格最低点・平均点は大学が専攻別に公表"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/iyakuhoken/index.html"
    ]
  },
  {
    "id": "kanazawa-hs-ot",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "医薬保健学域 保健学類 作業療法学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "理学療法学・作業療法学専攻 前期",
    "quota": 20,
    "quotaNote": "理学療法学・作業療法学専攻 合同で20人（マナビジョン 2027年度）",
    "hensachi": 47.5,
    "kyoteRate": 62,
    "bairitsu": null,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "国200 数200 英200（R100/L100） 地公100 理200（2科目） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "英語500・理科1000（1科目）",
    "nijiNote": "2次数学なし・理科の比重が非常に大きい",
    "results": [
      {
        "year": 2026,
        "min": 1430.5,
        "avg": 1518.3
      },
      {
        "year": 2025,
        "min": 1309.7,
        "avg": 1457.8
      }
    ],
    "suitedFor": [
      "2次理科1科目に自信がある人",
      "2次で数学を使いたくない人",
      "作業療法士を目指す人"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "2026年度の合格最低点・平均点は大学公表の前期入試成績（総合点）、2025年度はKei-Net掲載値",
      "倍率は理学療法学・作業療法学専攻の合算で公表（2026年度実質2.3）のため個別値なし",
      "ボーダーは河合塾が両専攻合同で設定",
      "合格最低点・平均点は大学が専攻別に公表"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/iyakuhoken/index.html"
    ]
  },
  {
    "id": "kanazawa-sendo-bun",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "融合学域 先導学類（文系傾斜）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "先導学類 文系傾斜 前期",
    "quota": 20,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 50,
    "kyoteRate": 64,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 2650,
    "kyoteMax": 950,
    "nijiMax": 1700,
    "kyoteBreakdown": "国200 数200 英200（R100/L100） 地公200（2科目） 理100（1科目） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "英語800・国語／数学／総合問題から2つ（各450）",
    "nijiNote": "2次英語の比重が大きい",
    "results": [
      {
        "year": 2026,
        "min": 1640.5,
        "avg": 1787.1
      },
      {
        "year": 2025,
        "min": 1475,
        "avg": 1728.3
      }
    ],
    "suitedFor": [
      "2次英語で大きく稼げる人",
      "2次の科目を選んで受けたい人",
      "起業・イノベーションに関心がある人"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "2026年度の合格最低点・平均点は大学公表の前期入試成績（総合点）、2025年度はKei-Net掲載値",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/yuugouakiraiki/index.html"
    ]
  },
  {
    "id": "kanazawa-sendo-ri",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "融合学域 先導学類（理系傾斜）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "先導学類 理系傾斜 前期",
    "quota": 20,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 50,
    "kyoteRate": 61,
    "bairitsu": 2.3,
    "bairitsuYear": 2026,
    "totalMax": 2650,
    "kyoteMax": 950,
    "nijiMax": 1700,
    "kyoteBreakdown": "国200 数200 英200（R100/L100） 地公100 理200（2科目） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学800・英語400・理科500（1科目）",
    "nijiNote": "2次数学の比重が大きい",
    "results": [
      {
        "year": 2026,
        "min": 1495.5,
        "avg": 1634.1
      },
      {
        "year": 2025,
        "min": 1553.5,
        "avg": 1725.3
      }
    ],
    "suitedFor": [
      "2次数学で大きく稼げる人",
      "理科は1科目で受けたい人",
      "起業・イノベーションに関心がある人"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "2026年度の合格最低点・平均点は大学公表の前期入試成績（総合点）、2025年度はKei-Net掲載値",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/yuugouakiraiki/index.html"
    ]
  },
  {
    "id": "kanazawa-kanko-bun",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "融合学域 観光デザイン学類（文系傾斜）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "観光デザイン学類 文系傾斜 前期",
    "quota": 23,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 52.5,
    "kyoteRate": 67,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 2650,
    "kyoteMax": 950,
    "nijiMax": 1700,
    "kyoteBreakdown": "国200 数200 英200（R100/L100） 地公200（2科目） 理100（1科目） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "英語800・国語／数学／総合問題から2つ（各450）",
    "nijiNote": "2次英語の比重が大きい",
    "results": [
      {
        "year": 2026,
        "min": 1676.3,
        "avg": 1813.3
      },
      {
        "year": 2025,
        "min": 1669,
        "avg": 1793.1
      }
    ],
    "suitedFor": [
      "2次英語で大きく稼げる人",
      "2次の科目を選んで受けたい人",
      "観光・地域デザインに関心がある人"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "2026年度の合格最低点・平均点は大学公表の前期入試成績（総合点）、2025年度はKei-Net掲載値",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/yuugouakiraiki/index.html"
    ]
  },
  {
    "id": "kanazawa-kanko-ri",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "融合学域 観光デザイン学類（理系傾斜）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "観光デザイン学類 理系傾斜 前期",
    "quota": 14,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 47.5,
    "kyoteRate": 62,
    "bairitsu": 1.2,
    "bairitsuYear": 2026,
    "totalMax": 2650,
    "kyoteMax": 950,
    "nijiMax": 1700,
    "kyoteBreakdown": "国200 数200 英200（R100/L100） 地公100 理200（2科目） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学800・英語400・理科500（1科目）",
    "nijiNote": "2次数学の比重が大きい",
    "results": [
      {
        "year": 2026,
        "min": 1409,
        "avg": 1593.9
      },
      {
        "year": 2025,
        "min": 1545.5,
        "avg": 1696.9
      }
    ],
    "suitedFor": [
      "2次数学で大きく稼げる人",
      "理科は1科目で受けたい人",
      "観光をデータで考えたい人"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "2026年度の合格最低点・平均点は大学公表の前期入試成績（総合点）、2025年度はKei-Net掲載値",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/yuugouakiraiki/index.html"
    ]
  },
  {
    "id": "kanazawa-smart-bun",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "融合学域 スマート創成科学類（文系傾斜）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "スマート創成科学類 文系傾斜 前期",
    "quota": 15,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 47.5,
    "kyoteRate": 61,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 2650,
    "kyoteMax": 950,
    "nijiMax": 1700,
    "kyoteBreakdown": "国200 数200 英200（R100/L100） 地公200（2科目） 理100（1科目） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "英語800・国語／数学／総合問題から2つ（各450）",
    "nijiNote": "2次英語の比重が大きい",
    "results": [
      {
        "year": 2026,
        "min": 1730.5,
        "avg": 1817.8
      },
      {
        "year": 2025,
        "min": 1297,
        "avg": 1666.1
      }
    ],
    "suitedFor": [
      "2次英語で大きく稼げる人",
      "文系からデータ・技術を学びたい人",
      "2次の科目を選んで受けたい人"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "2026年度の合格最低点・平均点は大学公表の前期入試成績（総合点）、2025年度はKei-Net掲載値",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/yuugouakiraiki/index.html"
    ]
  },
  {
    "id": "kanazawa-smart-ri",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "融合学域 スマート創成科学類（理系傾斜）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "スマート創成科学類 理系傾斜 前期",
    "quota": 27,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 47.5,
    "kyoteRate": 61,
    "bairitsu": 2.9,
    "bairitsuYear": 2026,
    "totalMax": 2650,
    "kyoteMax": 950,
    "nijiMax": 1700,
    "kyoteBreakdown": "国200 数200 英200（R100/L100） 地公100 理200（2科目） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学800・英語400・理科500（1科目）",
    "nijiNote": "2次数学の比重が大きい",
    "results": [
      {
        "year": 2026,
        "min": 1522,
        "avg": 1615.4
      },
      {
        "year": 2025,
        "min": 1313,
        "avg": 1621.3
      }
    ],
    "suitedFor": [
      "2次数学で大きく稼げる人",
      "理科は1科目で受けたい人",
      "社会課題を技術で解きたい人"
    ],
    "footnotes": [
      "科目別配点・募集人員はマナビジョン掲載の2027年度入試情報。共テ／個別の満点は大学公表の2026年度入試成績と一致",
      "2026年度の合格最低点・平均点は大学公表の前期入試成績（総合点）、2025年度はKei-Net掲載値",
      "倍率はKei-Net掲載の2026年度実質倍率（受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1200/general/border_rate",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/yuugouakiraiki/index.html"
    ]
  },
  {
    "id": "kanazawa-law",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "人間社会学域 法学類",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "法学類 前期（学類別）",
    "quota": 125,
    "quotaNote": "マナビジョン 2027年度",
    "hensachi": 52.5,
    "kyoteRate": 66,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "国200 数200 英200 地公200（2科目） 理100 情報50",
    "kyoteNote": "英語資格の活用可",
    "nijiBreakdown": "国語500・数学500・英語500",
    "nijiNote": "",
    "results": [
      {
        "year": 2026,
        "min": 1582.3,
        "avg": 1697.3
      },
      {
        "year": 2025,
        "min": 1556.7,
        "avg": 1674.6
      }
    ],
    "suitedFor": [
      "2次の国数英3教科で勝負できる人",
      "2次比率が高い入試で逆転したい人",
      "数学も得意な文系の人"
    ],
    "footnotes": [
      "2026年度の合格最低点・平均点は大学公表「令和8年度入試成績（前期）」、2025年度はKei-Net掲載値。倍率はKei-Net（受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/general/border_rate/1200",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/ningenshakai/"
    ]
  },
  {
    "id": "kanazawa-econ",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "人間社会学域 経済学類",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "経済学類 前期（学類別）",
    "quota": 101,
    "quotaNote": "マナビジョン 2027年度",
    "hensachi": 52.5,
    "kyoteRate": 67,
    "bairitsu": 1.4,
    "bairitsuYear": 2026,
    "totalMax": 1750,
    "kyoteMax": 700,
    "nijiMax": 1050,
    "kyoteBreakdown": "国100 数100 英100 地公200（2科目） 理100 情報100",
    "kyoteNote": "英語資格の活用可",
    "nijiBreakdown": "国語350・数学350・英語350",
    "nijiNote": "",
    "results": [
      {
        "year": 2026,
        "min": 1100.3,
        "avg": 1196.4
      },
      {
        "year": 2025,
        "min": 1130.3,
        "avg": 1217.9
      }
    ],
    "suitedFor": [
      "2次の国数英が均等に得意な人",
      "2次で挽回したい共テ苦手な人",
      "経済を数学的にも学びたい人"
    ],
    "footnotes": [
      "2026年度の合格最低点・平均点は大学公表「令和8年度入試成績（前期）」、2025年度はKei-Net掲載値。倍率はKei-Net（受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/general/border_rate/1200",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/ningenshakai/"
    ]
  },
  {
    "id": "kanazawa-eic",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "理工学域 電子情報通信学類",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "電子情報通信学類 前期（学類別）",
    "quota": 61,
    "quotaNote": "マナビジョン 2027年度",
    "hensachi": 50,
    "kyoteRate": 63,
    "bairitsu": null,
    "bairitsuYear": 2026,
    "totalMax": 2450,
    "kyoteMax": 950,
    "nijiMax": 1500,
    "kyoteBreakdown": "国200 数200 英200 地公100 理200（物・化） 情報50",
    "kyoteNote": "英語資格の活用可",
    "nijiBreakdown": "数学600（Ⅰ〜Ⅲ・A〜C）・英語450・物理450",
    "nijiNote": "理科は物理のみ",
    "results": [
      {
        "year": 2026,
        "min": 1493.3,
        "avg": 1627.4
      },
      {
        "year": 2025,
        "min": 1556.2,
        "avg": 1704.5
      }
    ],
    "suitedFor": [
      "2次の数学と物理が得意な人",
      "2次比率が高い入試で逆転したい人",
      "電子・情報・通信を学びたい人"
    ],
    "footnotes": [
      "2026年度の合格最低点・平均点は大学公表「令和8年度入試成績（前期）」、2025年度はKei-Net掲載値。倍率はKei-Net（受験者÷合格者）",
      "倍率はKei-Netで機械工学・フロンティア工学・電子情報通信の合同区分のみ掲載（2026年度 1.7）のため単独値なし"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/general/border_rate/1200",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/rikougakuiki/"
    ]
  },
  {
    "id": "kanazawa-med",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "医薬保健学域 医学類",
    "category": "医",
    "isMedical": true,
    "quotaLabel": "医学類 前期",
    "quota": 77,
    "quotaNote": "マナビジョン 2027年度",
    "hensachi": 65,
    "kyoteRate": 82,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 3050,
    "kyoteMax": 950,
    "nijiMax": 2100,
    "kyoteBreakdown": "国200 数200 英200 地公100 理200（2科目） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学600・英語600・理科600（物理・化学）・面接300",
    "nijiNote": "面接300点",
    "results": [
      {
        "year": 2026,
        "min": 2311.5,
        "avg": 2406.7
      },
      {
        "year": 2025,
        "min": 2375,
        "avg": 2511.4
      }
    ],
    "suitedFor": [
      "2次の数英理で高得点を狙える人",
      "2次比率約7割の入試が合う人",
      "面接（300点）にも備えられる人"
    ],
    "footnotes": [
      "2段階選抜あり（基準は要項で要確認）",
      "2次理科の科目指定はマナビジョン掲載に基づく（要項で要確認）",
      "2026年度の合格最低点・平均点は大学公表「令和8年度入試成績（前期）」、2025年度はKei-Net掲載値。倍率はKei-Net（受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/general/border_rate/1200",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/iyakuhoken/"
    ]
  },
  {
    "id": "kanazawa-pharm",
    "univ": "金沢大学",
    "univShort": "金沢大",
    "faculty": "医薬保健学域 薬学類",
    "category": "薬",
    "isMedical": false,
    "quotaLabel": "薬学類 前期",
    "quota": 53,
    "quotaNote": "マナビジョン 2027年度",
    "hensachi": 57.5,
    "kyoteRate": 74,
    "bairitsu": 3.1,
    "bairitsuYear": 2026,
    "totalMax": 2000,
    "kyoteMax": 800,
    "nijiMax": 1200,
    "kyoteBreakdown": "国100 数200 英200 地公50 理200（物・化） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学300・英語300・理科600（物理・化学）",
    "nijiNote": "理科の配点が大きい。面接なし",
    "results": [
      {
        "year": 2026,
        "min": 1315,
        "avg": 1412.1
      },
      {
        "year": 2025,
        "min": 1416.5,
        "avg": 1489.3
      }
    ],
    "suitedFor": [
      "物理・化学の2次記述が得意な人",
      "国語の配点が小さい方が有利な人",
      "薬学研究・臨床に関心がある人"
    ],
    "footnotes": [
      "2026年度の合格最低点・平均点は大学公表「令和8年度入試成績（前期）」、2025年度はKei-Net掲載値。倍率はKei-Net（受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/general/border_rate/1200",
      "https://search.keinet.ne.jp/1200/general/exam_result",
      "https://www.kanazawa-u.ac.jp/wp/wp-content/uploads/2026/04/2-01.r8nyusi_seiseki_zenki.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/1220/nyushi/iyakuhoken/"
    ]
  },
  {
    "id": "omu-gs-kis",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "現代システム科学域 知識情報システム学類",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "知識情報システム学類",
    "quota": 40,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 52.5,
    "kyoteRate": 72,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 950,
    "kyoteMax": 500,
    "nijiMax": 450,
    "kyoteBreakdown": "国100 数100 理100(2科目) 外100(L25) 情報50 地歴・公民50",
    "kyoteNote": "合計500点",
    "nijiBreakdown": "数250・英200",
    "nijiNote": "2次国語・理科なし",
    "results": [
      {
        "year": 2026,
        "min": 583.25,
        "avg": 628.66
      },
      {
        "year": 2025,
        "min": 592,
        "avg": 617.5
      }
    ],
    "suitedFor": [
      "2次は数学・英語の2教科で勝負したい人",
      "共テで幅広く得点できる人",
      "情報を文理融合で学びたい人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の入試結果（総合点）",
      "2025年度の値はベネッセ掲載値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/1205/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/1205/subject/?facultyID=005",
      "https://passnavi.obunsha.co.jp/univ/1205/border/",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://www.omu.ac.jp/admissions/assets/OMU2026_HLA.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/heikin/"
    ]
  },
  {
    "id": "omu-law",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "法学部 法学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "法学科",
    "quota": 155,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 57.5,
    "kyoteRate": 76,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 1550,
    "kyoteMax": 950,
    "nijiMax": 600,
    "kyoteBreakdown": "国200 数200 理100 外200(L50) 情報50 地歴・公民200(2科目・地歴1必須)",
    "kyoteNote": "合計950点（共テ比率61%）",
    "nijiBreakdown": "国300・英300",
    "nijiNote": "2次国語（記述）あり・2次数学なし",
    "results": [
      {
        "year": 2026,
        "min": 1097.5,
        "avg": 1140.02
      },
      {
        "year": 2025,
        "min": 1068.5,
        "avg": 1108.9
      }
    ],
    "suitedFor": [
      "共テで高得点を取れる人",
      "2次は国語・英語の2教科で戦いたい人",
      "数学を2次で使いたくない人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の入試結果（総合点）",
      "2025年度の値はベネッセ掲載値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/1205/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/1205/subject/?facultyID=015",
      "https://passnavi.obunsha.co.jp/univ/1205/border/",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://www.omu.ac.jp/admissions/assets/OMU2026_HLA.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/heikin/"
    ]
  },
  {
    "id": "omu-com",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "商学部 商学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "商学部（一般方式）",
    "quota": 198,
    "quotaNote": "2026年度募集人員。2027年度は別に「専門・総合」方式の掲載あり（要項で確認）",
    "hensachi": 60,
    "kyoteRate": 76,
    "bairitsu": 3.3,
    "bairitsuYear": 2026,
    "totalMax": 1025,
    "kyoteMax": 525,
    "nijiMax": 500,
    "kyoteBreakdown": "国100 数100 理50 外150(L37.5) 情報25 地歴・公民100(2科目・地歴1必須)",
    "kyoteNote": "合計525点",
    "nijiBreakdown": "国160・数170・英170",
    "nijiNote": "2次国語（記述）あり",
    "results": [
      {
        "year": 2026,
        "min": 702.9,
        "avg": 730.62
      },
      {
        "year": 2025,
        "min": 645.9,
        "avg": 682.4
      }
    ],
    "suitedFor": [
      "英語が得意で共テでも稼げる人",
      "国・数・英を均等に取れる人",
      "共テと2次がほぼ半々の配点が合う人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の入試結果（総合点）",
      "2025年度の値はベネッセ掲載値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/1205/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/1205/subject/?facultyID=025",
      "https://passnavi.obunsha.co.jp/univ/1205/border/",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://www.omu.ac.jp/admissions/assets/OMU2026_HLA.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/heikin/"
    ]
  },
  {
    "id": "omu-eng-info",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "工学部 情報工学科",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "情報工学科",
    "quota": 24,
    "quotaNote": "2026年度前期の募集人員（工学部は中期日程もあり）",
    "hensachi": 57.5,
    "kyoteRate": 76,
    "bairitsu": 5.6,
    "bairitsuYear": 2026,
    "totalMax": 1220,
    "kyoteMax": 620,
    "nijiMax": 600,
    "kyoteBreakdown": "国140 数130 理130(2科目) 外140(L35) 情報20 地歴・公民60",
    "kyoteNote": "合計620点",
    "nijiBreakdown": "数250・理200(物理or化学)・英150",
    "nijiNote": "2次国語なし",
    "results": [
      {
        "year": 2026,
        "min": 833.55,
        "avg": 874.41
      },
      {
        "year": 2025,
        "min": 803.4,
        "avg": 836.4
      }
    ],
    "suitedFor": [
      "共テで高得点を取れる人",
      "共テと2次がほぼ半々の配点が合う人",
      "少人数・高倍率でも挑戦したい人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の入試結果（総合点）",
      "2025年度の値はベネッセ掲載値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "前期の募集人員が少なく倍率が高め"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/1205/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/1205/subject/?facultyID=035",
      "https://passnavi.obunsha.co.jp/univ/1205/border/",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://www.omu.ac.jp/admissions/assets/OMU2026_HLA.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/heikin/"
    ]
  },
  {
    "id": "omu-vet",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "獣医学部 獣医学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "獣医学科",
    "quota": 35,
    "quotaNote": "2026年度募集人員（2027年度は要項で確認）",
    "hensachi": 62.5,
    "kyoteRate": 81,
    "bairitsu": 3.8,
    "bairitsuYear": 2026,
    "totalMax": 1550,
    "kyoteMax": 850,
    "nijiMax": 700,
    "kyoteBreakdown": "国200 数200 理100(2科目) 外200(L50) 情報50 地歴・公民100",
    "kyoteNote": "合計850点（共テ比率55%）",
    "nijiBreakdown": "数200・理300(2科目)・英200",
    "nijiNote": "2次国語なし・面接なし",
    "results": [
      {
        "year": 2026,
        "min": 1102,
        "avg": 1153.46
      },
      {
        "year": 2025,
        "min": 1087.5,
        "avg": 1142.3
      }
    ],
    "suitedFor": [
      "共テで8割超を安定して取れる人",
      "2次理科（300点）が得意な人",
      "獣医師を目指す人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の入試結果（総合点）",
      "2025年度の値はベネッセ掲載値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/1205/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/1205/subject/?facultyID=045",
      "https://passnavi.obunsha.co.jp/univ/1205/border/",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://www.omu.ac.jp/admissions/assets/OMU2026_HLA.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/heikin/"
    ]
  },
  {
    "id": "omu-med",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "医学部 医学科",
    "category": "医",
    "isMedical": true,
    "quotaLabel": "医学科（一般枠）",
    "quota": 76,
    "quotaNote": "2026年度前期の募集人員（パスナビ表示）",
    "hensachi": 67.5,
    "kyoteRate": 85,
    "bairitsu": 2.8,
    "bairitsuYear": 2026,
    "totalMax": 1575,
    "kyoteMax": 675,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数200 理200(2科目) 外100(L25) 情報25 地歴・公民50",
    "kyoteNote": "合計675点（数・理の比重大）",
    "nijiBreakdown": "数300・理300(2科目)・英300・面接",
    "nijiNote": "2次国語なし・面接あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 1202.75,
        "avg": 1264.86
      },
      {
        "year": 2025,
        "min": 1142.5,
        "avg": 1210.8
      }
    ],
    "suitedFor": [
      "共テの数学・理科で高得点を取れる人",
      "2次の数・理・英を均等に取れる人",
      "面接で適性を示せる人"
    ],
    "footnotes": [
      "2026年度の最低点・平均点は大学公表の入試結果（総合点）",
      "2025年度の値はベネッセ掲載値（小数1桁）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "合格者成績は大阪府指定医療枠を除いた点数",
      "面接で医師・研究者としての適性を判断し、学力検査の成績にかかわらず不合格となることがある",
      "2段階選抜あり（パスナビ表記「二段階」、基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/1205/difficulty/",
      "https://passnavi.obunsha.co.jp/univ/1205/subject/?facultyID=050",
      "https://passnavi.obunsha.co.jp/univ/1205/border/",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://www.omu.ac.jp/admissions/assets/OMU2026_HLA.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/heikin/"
    ]
  },
  {
    "id": "omu-lit",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "文学部（学部一括）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "文学部 前期",
    "quota": 125,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 60,
    "kyoteRate": 77,
    "bairitsu": 3.8,
    "bairitsuYear": 2026,
    "totalMax": 875,
    "kyoteMax": 475,
    "nijiMax": 400,
    "kyoteBreakdown": "国100 数100 英100（R75/L25） 地公100（2科目） 理50 情報25",
    "kyoteNote": "地歴公民は地理・日本史・世界史から1科目以上",
    "nijiBreakdown": "国語200・英語200",
    "nijiNote": "2次国語（記述）あり・2次数学なし",
    "results": [
      {
        "year": 2026,
        "min": 615,
        "avg": 642.11
      },
      {
        "year": 2025,
        "min": 609.5,
        "avg": 633.12
      }
    ],
    "suitedFor": [
      "2次の国語・英語記述が得意な人",
      "共テでも高得点を取れる人",
      "数学を2次で使いたくない人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/bun/index.html"
    ]
  },
  {
    "id": "omu-econ",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "経済学部 経済学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "経済学科 前期",
    "quota": 185,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 60,
    "kyoteRate": 74,
    "bairitsu": 3.6,
    "bairitsuYear": 2026,
    "totalMax": 925,
    "kyoteMax": 475,
    "nijiMax": 450,
    "kyoteBreakdown": "国100 数100 英100（R75/L25） 地公100（2科目） 理50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "国語150・数学150（Ⅰ・Ⅱ・A・B・C）・英語150",
    "nijiNote": "2次は国・数・英の3教科均等",
    "results": [
      {
        "year": 2026,
        "min": 603,
        "avg": 630.09
      },
      {
        "year": 2025,
        "min": 577,
        "avg": 607.08
      }
    ],
    "suitedFor": [
      "国・数・英を均等に取れる人",
      "2次数学も得点源にできる文系",
      "共テと2次がほぼ半々の配点が合う人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/keizai/index.html"
    ]
  },
  {
    "id": "omu-sci-math",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "理学部 数学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "数学科 前期",
    "quota": 30,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 72,
    "bairitsu": 3.3,
    "bairitsuYear": 2026,
    "totalMax": 975,
    "kyoteMax": 475,
    "nijiMax": 500,
    "kyoteBreakdown": "国100 数100 英100（R75/L25） 地公50 理100（2科目） 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学200（Ⅰ〜Ⅲ・A〜C）・英語100・理科200",
    "nijiNote": "2次比率が約51%",
    "results": [
      {
        "year": 2026,
        "min": 620.5,
        "avg": 650.53
      },
      {
        "year": 2025,
        "min": 608.25,
        "avg": 635.38
      }
    ],
    "suitedFor": [
      "2次の数学・理科で稼げる人",
      "英語の配点が小さい方が有利な人",
      "数学を専門的に学びたい人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/ri/index.html"
    ]
  },
  {
    "id": "omu-sci-phys",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "理学部 物理学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "物理学科 前期",
    "quota": 52,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 72,
    "bairitsu": 3.3,
    "bairitsuYear": 2026,
    "totalMax": 975,
    "kyoteMax": 475,
    "nijiMax": 500,
    "kyoteBreakdown": "国100 数100 英100（R75/L25） 地公50 理100（2科目） 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学200・英語100・理科200（物理必須）",
    "nijiNote": "2次比率が約51%",
    "results": [
      {
        "year": 2026,
        "min": 615.5,
        "avg": 658.22
      },
      {
        "year": 2025,
        "min": 588.25,
        "avg": 621.9
      }
    ],
    "suitedFor": [
      "2次の物理・数学が得意な人",
      "英語の配点が小さい方が有利な人",
      "物理学を専門的に学びたい人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/ri/index.html"
    ]
  },
  {
    "id": "omu-sci-chem",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "理学部 化学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "化学科 前期",
    "quota": 60,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 52.5,
    "kyoteRate": 71,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 975,
    "kyoteMax": 475,
    "nijiMax": 500,
    "kyoteBreakdown": "国100 数100 英100（R75/L25） 地公50 理100（2科目） 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学200・英語100・理科200（物理・化学必須）",
    "nijiNote": "2次比率が約51%",
    "results": [
      {
        "year": 2026,
        "min": 607.25,
        "avg": 639.63
      },
      {
        "year": 2025,
        "min": 569,
        "avg": 595.89
      }
    ],
    "suitedFor": [
      "物理・化学の両方が得意な人",
      "英語の配点が小さい方が有利な人",
      "化学を専門的に学びたい人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/ri/index.html"
    ]
  },
  {
    "id": "omu-sci-bio",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "理学部 生物学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "生物学科 前期",
    "quota": 23,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 52.5,
    "kyoteRate": 71,
    "bairitsu": 3.2,
    "bairitsuYear": 2026,
    "totalMax": 975,
    "kyoteMax": 475,
    "nijiMax": 500,
    "kyoteBreakdown": "国100 数100 英100（R75/L25） 地公50 理100（2科目） 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学200・英語100・理科200",
    "nijiNote": "2次比率が約51%",
    "results": [
      {
        "year": 2026,
        "min": 614,
        "avg": 638.59
      },
      {
        "year": 2025,
        "min": 576.25,
        "avg": 600.96
      }
    ],
    "suitedFor": [
      "2次で生物を選びたい人",
      "数学・理科の記述で稼げる人",
      "生物学を専門的に学びたい人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/ri/index.html"
    ]
  },
  {
    "id": "omu-sci-earth",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "理学部 地球学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "地球学科 前期",
    "quota": 16,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 55,
    "kyoteRate": 72,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 975,
    "kyoteMax": 475,
    "nijiMax": 500,
    "kyoteBreakdown": "国100 数100 英100（R75/L25） 地公50 理100（2科目） 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学200・英語100・理科200（地学も選択可）",
    "nijiNote": "2次比率が約51%",
    "results": [
      {
        "year": 2026,
        "min": 605.75,
        "avg": 628.78
      },
      {
        "year": 2025,
        "min": 568.25,
        "avg": 595.9
      }
    ],
    "suitedFor": [
      "2次で地学も選べる方がいい人",
      "数学・理科の記述で稼げる人",
      "地球科学に関心がある人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/ri/index.html"
    ]
  },
  {
    "id": "omu-sci-biochem",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "理学部 生物化学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "生物化学科 前期",
    "quota": 23,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 3.7,
    "bairitsuYear": 2026,
    "totalMax": 975,
    "kyoteMax": 475,
    "nijiMax": 500,
    "kyoteBreakdown": "国100 数100 英100（R75/L25） 地公50 理100（2科目） 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学200・英語100・理科200",
    "nijiNote": "2次比率が約51%",
    "results": [
      {
        "year": 2026,
        "min": 619.5,
        "avg": 651.93
      },
      {
        "year": 2025,
        "min": 582.75,
        "avg": 617.66
      }
    ],
    "suitedFor": [
      "共テで高得点を取れる理系",
      "数学・理科の記述で稼げる人",
      "生命を分子レベルで学びたい人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/ri/index.html"
    ]
  },
  {
    "id": "omu-eng-aero",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "工学部 航空宇宙工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "航空宇宙工学科 前期",
    "quota": 8,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 5.8,
    "bairitsuYear": 2026,
    "totalMax": 1220,
    "kyoteMax": 620,
    "nijiMax": 600,
    "kyoteBreakdown": "国140 数130 英140（R105/L35） 地公60 理130（2科目） 情報20",
    "kyoteNote": "",
    "nijiBreakdown": "数学250（Ⅰ〜Ⅲ・A〜C）・英語150・理科200（物理・化学）",
    "nijiNote": "2次理科は物理・化学の2科目必須",
    "results": [
      {
        "year": 2026,
        "min": 852.1,
        "avg": 886.16
      },
      {
        "year": 2025,
        "min": 823.6,
        "avg": 841.08
      }
    ],
    "suitedFor": [
      "2次の数学・物理・化学で稼げる人",
      "少人数の難関学科に挑みたい人",
      "航空機・宇宙機に関心がある人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）",
      "工学部は別に中期日程の募集あり"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/kou/index.html"
    ]
  },
  {
    "id": "omu-eng-ocean",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "工学部 海洋システム工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "海洋システム工学科 前期",
    "quota": 14,
    "quotaNote": "2027年度募集人員（マナビジョン）。2026年度は10人",
    "hensachi": 55,
    "kyoteRate": 73,
    "bairitsu": 3.1,
    "bairitsuYear": 2026,
    "totalMax": 1220,
    "kyoteMax": 620,
    "nijiMax": 600,
    "kyoteBreakdown": "国140 数130 英140（R105/L35） 地公60 理130（2科目） 情報20",
    "kyoteNote": "",
    "nijiBreakdown": "数学250（Ⅰ〜Ⅲ・A〜C）・英語150・理科200（物理・化学）",
    "nijiNote": "2次理科は物理・化学の2科目必須",
    "results": [
      {
        "year": 2026,
        "min": 792.45,
        "avg": 812.34
      },
      {
        "year": 2025,
        "min": 756.1,
        "avg": 786.06
      }
    ],
    "suitedFor": [
      "2次の数学・物理・化学で稼げる人",
      "共テと2次が半々の配点が合う人",
      "船舶・海洋工学に関心がある人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）",
      "工学部は別に中期日程の募集あり"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/kou/index.html"
    ]
  },
  {
    "id": "omu-eng-mech",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "工学部 機械工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "機械工学科 前期",
    "quota": 49,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 3.2,
    "bairitsuYear": 2026,
    "totalMax": 1220,
    "kyoteMax": 620,
    "nijiMax": 600,
    "kyoteBreakdown": "国140 数130 英140（R105/L35） 地公60 理130（2科目） 情報20",
    "kyoteNote": "",
    "nijiBreakdown": "数学250（Ⅰ〜Ⅲ・A〜C）・英語150・理科200（物理・化学）",
    "nijiNote": "2次理科は物理・化学の2科目必須",
    "results": [
      {
        "year": 2026,
        "min": 804.5,
        "avg": 838.12
      },
      {
        "year": 2025,
        "min": 777.1,
        "avg": 812.29
      }
    ],
    "suitedFor": [
      "2次の数学・物理で稼げる人",
      "共テと2次が半々の配点が合う人",
      "機械・エネルギーに関心がある人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）",
      "工学部は別に中期日程の募集あり"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/kou/index.html"
    ]
  },
  {
    "id": "omu-eng-arch",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "工学部 建築学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "建築学科 前期",
    "quota": 21,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 76,
    "bairitsu": 4.7,
    "bairitsuYear": 2026,
    "totalMax": 1220,
    "kyoteMax": 620,
    "nijiMax": 600,
    "kyoteBreakdown": "国140 数130 英140（R105/L35） 地公60 理130（2科目） 情報20",
    "kyoteNote": "",
    "nijiBreakdown": "数学250（Ⅰ〜Ⅲ・A〜C）・英語150・理科200（物理・化学）",
    "nijiNote": "2次理科は物理・化学の2科目必須",
    "results": [
      {
        "year": 2026,
        "min": 828.6,
        "avg": 856.07
      },
      {
        "year": 2025,
        "min": 800.1,
        "avg": 828.68
      }
    ],
    "suitedFor": [
      "共テでも高得点を取れる人",
      "2次の数学・物理・化学で稼げる人",
      "建築・デザインに関心がある人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）",
      "工学部は別に中期日程の募集あり"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/kou/index.html"
    ]
  },
  {
    "id": "omu-eng-urban",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "工学部 都市学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "都市学科 前期",
    "quota": 35,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 55,
    "kyoteRate": 74,
    "bairitsu": 2.9,
    "bairitsuYear": 2026,
    "totalMax": 1220,
    "kyoteMax": 620,
    "nijiMax": 600,
    "kyoteBreakdown": "国140 数130 英140（R105/L35） 地公60 理130（2科目） 情報20",
    "kyoteNote": "",
    "nijiBreakdown": "数学250（Ⅰ〜Ⅲ・A〜C）・英語150・理科200（物理・化学）",
    "nijiNote": "2次理科は物理・化学の2科目必須",
    "results": [
      {
        "year": 2026,
        "min": 803.3,
        "avg": 832.2
      },
      {
        "year": 2025,
        "min": 769.5,
        "avg": 793.04
      }
    ],
    "suitedFor": [
      "2次の数学・物理・化学で稼げる人",
      "共テと2次が半々の配点が合う人",
      "都市・インフラに関心がある人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）",
      "工学部は別に中期日程の募集あり"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/kou/index.html"
    ]
  },
  {
    "id": "omu-eng-ep",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "工学部 電子物理工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "電子物理工学科 前期",
    "quota": 33,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 1220,
    "kyoteMax": 620,
    "nijiMax": 600,
    "kyoteBreakdown": "国140 数130 英140（R105/L35） 地公60 理130（2科目） 情報20",
    "kyoteNote": "",
    "nijiBreakdown": "数学250（Ⅰ〜Ⅲ・A〜C）・英語150・理科200（物理・化学）",
    "nijiNote": "2次理科は物理・化学の2科目必須",
    "results": [
      {
        "year": 2026,
        "min": 793.55,
        "avg": 818.27
      },
      {
        "year": 2025,
        "min": 764.45,
        "avg": 789.13
      }
    ],
    "suitedFor": [
      "2次の数学・物理で稼げる人",
      "共テと2次が半々の配点が合う人",
      "半導体・電子デバイスに関心"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）",
      "工学部は別に中期日程の募集あり"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/kou/index.html"
    ]
  },
  {
    "id": "omu-eng-ees",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "工学部 電気電子システム工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "電気電子システム工学科 前期",
    "quota": 21,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 2.6,
    "bairitsuYear": 2026,
    "totalMax": 1220,
    "kyoteMax": 620,
    "nijiMax": 600,
    "kyoteBreakdown": "国140 数130 英140（R105/L35） 地公60 理130（2科目） 情報20",
    "kyoteNote": "",
    "nijiBreakdown": "数学250（Ⅰ〜Ⅲ・A〜C）・英語150・理科200（物理・化学）",
    "nijiNote": "2次理科は物理・化学の2科目必須",
    "results": [
      {
        "year": 2026,
        "min": 809.7,
        "avg": 840.2
      },
      {
        "year": 2025,
        "min": 787.6,
        "avg": 818.63
      }
    ],
    "suitedFor": [
      "2次の数学・物理で稼げる人",
      "共テと2次が半々の配点が合う人",
      "電気・エネルギー系に関心がある人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）",
      "工学部は別に中期日程の募集あり"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/kou/index.html"
    ]
  },
  {
    "id": "omu-eng-ac",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "工学部 応用化学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "応用化学科 前期",
    "quota": 15,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 2.9,
    "bairitsuYear": 2026,
    "totalMax": 1220,
    "kyoteMax": 620,
    "nijiMax": 600,
    "kyoteBreakdown": "国140 数130 英140（R105/L35） 地公60 理130（2科目） 情報20",
    "kyoteNote": "",
    "nijiBreakdown": "数学250（Ⅰ〜Ⅲ・A〜C）・英語150・理科200（物理・化学）",
    "nijiNote": "2次理科は物理・化学の2科目必須",
    "results": [
      {
        "year": 2026,
        "min": 789.55,
        "avg": 818.42
      },
      {
        "year": 2025,
        "min": 798.3,
        "avg": 827.72
      }
    ],
    "suitedFor": [
      "2次の化学・数学が得意な人",
      "共テと2次が半々の配点が合う人",
      "化学を工学に活かしたい人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）",
      "工学部は別に中期日程の募集あり"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/kou/index.html"
    ]
  },
  {
    "id": "omu-eng-ce",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "工学部 化学工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "化学工学科 前期",
    "quota": 8,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 55,
    "kyoteRate": 73,
    "bairitsu": 1.9,
    "bairitsuYear": 2026,
    "totalMax": 1220,
    "kyoteMax": 620,
    "nijiMax": 600,
    "kyoteBreakdown": "国140 数130 英140（R105/L35） 地公60 理130（2科目） 情報20",
    "kyoteNote": "",
    "nijiBreakdown": "数学250（Ⅰ〜Ⅲ・A〜C）・英語150・理科200（物理・化学）",
    "nijiNote": "2次理科は物理・化学の2科目必須",
    "results": [
      {
        "year": 2026,
        "min": 795.65,
        "avg": 825.71
      },
      {
        "year": 2025,
        "min": 763.95,
        "avg": 780.76
      }
    ],
    "suitedFor": [
      "2次の数学・化学が得意な人",
      "少人数の学科で学びたい人",
      "化学プロセス・プラントに関心"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）",
      "工学部は別に中期日程の募集あり"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/kou/index.html"
    ]
  },
  {
    "id": "omu-eng-mat",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "工学部 マテリアル工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "マテリアル工学科 前期",
    "quota": 10,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 74,
    "bairitsu": 3.3,
    "bairitsuYear": 2026,
    "totalMax": 1220,
    "kyoteMax": 620,
    "nijiMax": 600,
    "kyoteBreakdown": "国140 数130 英140（R105/L35） 地公60 理130（2科目） 情報20",
    "kyoteNote": "",
    "nijiBreakdown": "数学250（Ⅰ〜Ⅲ・A〜C）・英語150・理科200（物理・化学）",
    "nijiNote": "2次理科は物理・化学の2科目必須",
    "results": [
      {
        "year": 2026,
        "min": 790.95,
        "avg": 816.97
      },
      {
        "year": 2025,
        "min": 761.8,
        "avg": 777.9
      }
    ],
    "suitedFor": [
      "2次の数学・物理・化学で稼げる人",
      "少人数の学科で学びたい人",
      "金属・材料に関心がある人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）",
      "工学部は別に中期日程の募集あり"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/kou/index.html"
    ]
  },
  {
    "id": "omu-eng-cb",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "工学部 化学バイオ工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "化学バイオ工学科 前期",
    "quota": 35,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 2.9,
    "bairitsuYear": 2026,
    "totalMax": 1220,
    "kyoteMax": 620,
    "nijiMax": 600,
    "kyoteBreakdown": "国140 数130 英140（R105/L35） 地公60 理130（2科目） 情報20",
    "kyoteNote": "",
    "nijiBreakdown": "数学250（Ⅰ〜Ⅲ・A〜C）・英語150・理科200（物理・化学）",
    "nijiNote": "2次理科は物理・化学の2科目必須",
    "results": [
      {
        "year": 2026,
        "min": 782.45,
        "avg": 811.68
      },
      {
        "year": 2025,
        "min": 761.95,
        "avg": 787.48
      }
    ],
    "suitedFor": [
      "2次の化学・数学が得意な人",
      "共テと2次が半々の配点が合う人",
      "バイオ・化学工学に関心がある人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）",
      "工学部は別に中期日程の募集あり"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/kou/index.html"
    ]
  },
  {
    "id": "omu-agr-abs",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "農学部 応用生物科学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "応用生物科学科 前期",
    "quota": 30,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 72,
    "bairitsu": 4.3,
    "bairitsuYear": 2026,
    "totalMax": 1075,
    "kyoteMax": 475,
    "nijiMax": 600,
    "kyoteBreakdown": "国100 数100 英100（R75/L25） 地公50 理100（2科目） 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学200（Ⅰ〜Ⅲ・A〜C）・英語100・理科300（2科目）",
    "nijiNote": "2次比率が約56%・理科の比重が大きい",
    "results": [
      {
        "year": 2026,
        "min": 661,
        "avg": 697.37
      },
      {
        "year": 2025,
        "min": 577,
        "avg": 650.5
      }
    ],
    "suitedFor": [
      "2次の理科2科目で稼げる人",
      "共テ失点を2次で挽回したい人",
      "植物・動物の生命科学に関心"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/nou/index.html"
    ]
  },
  {
    "id": "omu-agr-abc",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "農学部 生命機能化学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "生命機能化学科 前期",
    "quota": 30,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 74,
    "bairitsu": 4.1,
    "bairitsuYear": 2026,
    "totalMax": 1075,
    "kyoteMax": 475,
    "nijiMax": 600,
    "kyoteBreakdown": "国100 数100 英100（R75/L25） 地公50 理100（2科目） 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学200（Ⅰ〜Ⅲ・A〜C）・英語100・理科300（2科目）",
    "nijiNote": "2次比率が約56%・理科の比重が大きい",
    "results": [
      {
        "year": 2026,
        "min": 688.25,
        "avg": 728.69
      },
      {
        "year": 2025,
        "min": 635.75,
        "avg": 680.65
      }
    ],
    "suitedFor": [
      "2次の化学・生物が得意な人",
      "共テ失点を2次で挽回したい人",
      "食品・生命化学に関心がある人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/nou/index.html"
    ]
  },
  {
    "id": "omu-agr-green",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "農学部 緑地環境科学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "緑地環境科学科 前期",
    "quota": 30,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 55,
    "kyoteRate": 72,
    "bairitsu": 3.9,
    "bairitsuYear": 2026,
    "totalMax": 1075,
    "kyoteMax": 475,
    "nijiMax": 600,
    "kyoteBreakdown": "国100 数100 英100（R75/L25） 地公50 理100（2科目） 情報25",
    "kyoteNote": "共テ理科は地学も選択可",
    "nijiBreakdown": "数学200（Ⅰ〜Ⅲ・A〜C）・英語100・理科300（2科目）",
    "nijiNote": "2次比率が約56%・理科の比重が大きい",
    "results": [
      {
        "year": 2026,
        "min": 653.5,
        "avg": 698.39
      },
      {
        "year": 2025,
        "min": 591.25,
        "avg": 628.94
      }
    ],
    "suitedFor": [
      "2次の理科2科目で稼げる人",
      "共テで地学も選びたい人",
      "緑地・環境づくりに関心がある人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/nou/index.html"
    ]
  },
  {
    "id": "omu-med-pref",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "医学部 医学科（大阪府指定医療枠）",
    "category": "医",
    "isMedical": true,
    "quotaLabel": "医学科 大阪府指定医療枠 前期",
    "quota": 1,
    "quotaNote": "マナビジョン掲載の2027年度募集人員（要項で要確認）",
    "hensachi": 67.5,
    "kyoteRate": 84,
    "bairitsu": null,
    "bairitsuYear": 2026,
    "totalMax": 1575,
    "kyoteMax": 675,
    "nijiMax": 900,
    "kyoteBreakdown": "国100 数200 英100（R75/L25） 地公50 理200（2科目） 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学300・英語300・理科300（2科目）・面接",
    "nijiNote": "面接あり（配点の掲載なし）",
    "results": [],
    "suitedFor": [
      "大阪府内の地域医療に従事したい人",
      "2次の数・英・理で稼げる人",
      "医学科を受験する高得点層の人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点は府指定医療枠を除いた一般枠の値のみ公表のため掲載なし",
      "志願倍率は一般枠と合算で公表のため本枠の値なし",
      "2段階選抜あり（基準は要項で確認）",
      "卒業後の勤務義務など出願要件は要項で要確認"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "none"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/i/index.html"
    ]
  },
  {
    "id": "omu-reha-pt",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "医学部 リハビリテーション学科 理学療法学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "理学療法学専攻 前期",
    "quota": 15,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 55,
    "kyoteRate": 74,
    "bairitsu": 4.8,
    "bairitsuYear": 2026,
    "totalMax": 1250,
    "kyoteMax": 850,
    "nijiMax": 400,
    "kyoteBreakdown": "国200 数200 英200（R150/L50） 地公100 理100 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "英語100・面接300",
    "nijiNote": "面接の配点が大きい",
    "results": [
      {
        "year": 2026,
        "min": 945.5,
        "avg": 974.6
      },
      {
        "year": 2025,
        "min": 939.5,
        "avg": 966.31
      }
    ],
    "suitedFor": [
      "共テで高得点を取れる人",
      "面接で志望動機を語れる人",
      "理学療法士を目指す人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/i/index.html"
    ]
  },
  {
    "id": "omu-reha-ot",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "医学部 リハビリテーション学科 作業療法学専攻",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "作業療法学専攻 前期",
    "quota": 15,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 52.5,
    "kyoteRate": 68,
    "bairitsu": 3.9,
    "bairitsuYear": 2026,
    "totalMax": 1250,
    "kyoteMax": 850,
    "nijiMax": 400,
    "kyoteBreakdown": "国200 数200 英200（R150/L50） 地公100 理100 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "英語100・面接300",
    "nijiNote": "面接の配点が大きい",
    "results": [
      {
        "year": 2026,
        "min": 899.5,
        "avg": 945.19
      },
      {
        "year": 2025,
        "min": 872.5,
        "avg": 915.94
      }
    ],
    "suitedFor": [
      "共テで安定して得点できる人",
      "面接で志望動機を語れる人",
      "作業療法士を目指す人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/i/index.html"
    ]
  },
  {
    "id": "omu-nurs",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "看護学部 看護学科",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "看護学科 前期",
    "quota": 85,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 55,
    "kyoteRate": 66,
    "bairitsu": 3.1,
    "bairitsuYear": 2026,
    "totalMax": 1350,
    "kyoteMax": 950,
    "nijiMax": 400,
    "kyoteBreakdown": "国200 数200 英200（R150/L50） 地公100 理200 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "国語200・数学200・英語200のうち2教科（計400）",
    "nijiNote": "2次の教科の組合せは要項で確認。前期は面接なし",
    "results": [
      {
        "year": 2026,
        "min": 864.5,
        "avg": 922.62
      },
      {
        "year": 2025,
        "min": 881,
        "avg": 930.7
      }
    ],
    "suitedFor": [
      "共テで幅広く得点できる人",
      "面接なしで受けたい人",
      "看護職を目指す人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/kango/index.html"
    ]
  },
  {
    "id": "omu-hs-food",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "生活科学部 食栄養学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "食栄養学科 前期",
    "quota": 35,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 72,
    "bairitsu": 3.9,
    "bairitsuYear": 2026,
    "totalMax": 975,
    "kyoteMax": 525,
    "nijiMax": 450,
    "kyoteBreakdown": "国50 数150 英100（R75/L25） 地公50 理150（2科目） 情報25",
    "kyoteNote": "共テ国語は50点に圧縮",
    "nijiBreakdown": "数学175（Ⅰ・Ⅱ・A・B・C）・英語100・理科175（1科目）",
    "nijiNote": "数Ⅲなし",
    "results": [
      {
        "year": 2026,
        "min": 639.13,
        "avg": 681.96
      }
    ],
    "suitedFor": [
      "数学・理科が得意で国語が苦手な人",
      "数Ⅲなしで受けたい理系",
      "管理栄養士を目指す人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）",
      "2025年度は均等型（最低583.50/平均636.74）と理数重点型（最低623.75/平均676.27）に分かれて実施（いずれも満点975、Kei-Net）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/seikatsukagaku/index.html"
    ]
  },
  {
    "id": "omu-hs-living",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "生活科学部 居住環境学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "居住環境学科 前期",
    "quota": 34,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 74,
    "bairitsu": 2.9,
    "bairitsuYear": 2026,
    "totalMax": 825,
    "kyoteMax": 525,
    "nijiMax": 300,
    "kyoteBreakdown": "国100 数100 英100（R75/L25） 地公100 理100 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学150（Ⅰ・Ⅱ・A・B・C）・英語150",
    "nijiNote": "2次理科なし・数Ⅲなし",
    "results": [
      {
        "year": 2026,
        "min": 551.25,
        "avg": 579.49
      },
      {
        "year": 2025,
        "min": 560.25,
        "avg": 595.17
      }
    ],
    "suitedFor": [
      "共テで幅広く得点できる人",
      "2次は数学・英語で受けたい人",
      "住まい・インテリアに関心がある人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/seikatsukagaku/index.html"
    ]
  },
  {
    "id": "omu-hs-welfare",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "生活科学部 人間福祉学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "人間福祉学科 前期",
    "quota": 30,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 60,
    "kyoteRate": 74,
    "bairitsu": 4.2,
    "bairitsuYear": 2026,
    "totalMax": 825,
    "kyoteMax": 525,
    "nijiMax": 300,
    "kyoteBreakdown": "国100 数100 英100（R75/L25） 地公100 理100 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "英語150・国語または数学150",
    "nijiNote": "2次は英語＋国語か数学を選択",
    "results": [
      {
        "year": 2026,
        "min": 575.25,
        "avg": 596.91
      },
      {
        "year": 2025,
        "min": 557,
        "avg": 580.82
      }
    ],
    "suitedFor": [
      "共テで高得点を取れる人",
      "2次で国語か数学を選びたい人",
      "社会福祉に関心がある人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/seikatsukagaku/index.html"
    ]
  },
  {
    "id": "omu-gs-ess-ej",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "現代システム科学域 環境社会システム学類（英・国型）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "環境社会システム学類 英・国型",
    "quota": 30,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 60,
    "kyoteRate": 73,
    "bairitsu": 8.6,
    "bairitsuYear": 2026,
    "totalMax": 875,
    "kyoteMax": 475,
    "nijiMax": 400,
    "kyoteBreakdown": "国100 数100 英100（R75/L25） 地公100（2科目） 理50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "国語200・英語200",
    "nijiNote": "2次国語（記述）あり",
    "results": [
      {
        "year": 2026,
        "min": 630.75,
        "avg": 648.12
      },
      {
        "year": 2025,
        "min": 570.25,
        "avg": 598.84
      }
    ],
    "suitedFor": [
      "2次の国語・英語記述が得意な人",
      "共テ地歴公民2科目が得意な人",
      "環境と社会の関係に関心がある人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/gendaishisu/index.html"
    ]
  },
  {
    "id": "omu-gs-ess-rs",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "現代システム科学域 環境社会システム学類（理・数型）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "環境社会システム学類 理・数型",
    "quota": 20,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 71,
    "bairitsu": 4,
    "bairitsuYear": 2026,
    "totalMax": 825,
    "kyoteMax": 425,
    "nijiMax": 400,
    "kyoteBreakdown": "国100 数100 英100（R75/L25） 地公50 理50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学200（Ⅰ・Ⅱ・A・B・C）・理科200（1科目）",
    "nijiNote": "2次英語なし",
    "results": [
      {
        "year": 2026,
        "min": 565.5,
        "avg": 586.13
      },
      {
        "year": 2025,
        "min": 570.75,
        "avg": 599.65
      }
    ],
    "suitedFor": [
      "2次は数学・理科で受けたい人",
      "英語の2次試験を避けたい人",
      "環境問題を理系視点で学びたい人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/gendaishisu/index.html"
    ]
  },
  {
    "id": "omu-gs-edu",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "現代システム科学域 教育福祉学類",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "教育福祉学類",
    "quota": 30,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 55,
    "kyoteRate": 71,
    "bairitsu": 2.3,
    "bairitsuYear": 2026,
    "totalMax": 875,
    "kyoteMax": 475,
    "nijiMax": 400,
    "kyoteBreakdown": "国100 数100（1科目） 英100（R75/L25） 地公100（2科目） 理50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "英語200・小論文200",
    "nijiNote": "小論文あり",
    "results": [
      {
        "year": 2026,
        "min": 562.25,
        "avg": 598.53
      },
      {
        "year": 2025,
        "min": 579.25,
        "avg": 613.56
      }
    ],
    "suitedFor": [
      "小論文で考えを表現できる人",
      "2次は英語と小論文で受けたい人",
      "教育・福祉に関心がある人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/gendaishisu/index.html"
    ]
  },
  {
    "id": "omu-gs-psy-ej",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "現代システム科学域 心理学類（英・国型）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "心理学類 英・国型",
    "quota": 20,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 60,
    "kyoteRate": 77,
    "bairitsu": 5.8,
    "bairitsuYear": 2026,
    "totalMax": 810,
    "kyoteMax": 410,
    "nijiMax": 400,
    "kyoteBreakdown": "国100 数100 英100（R75/L25） 地公50 理50 情報10",
    "kyoteNote": "",
    "nijiBreakdown": "国語200・英語200",
    "nijiNote": "2次国語（記述）あり",
    "results": [
      {
        "year": 2026,
        "min": 597.2,
        "avg": 621.07
      },
      {
        "year": 2025,
        "min": 556.9,
        "avg": 575.52
      }
    ],
    "suitedFor": [
      "2次の国語・英語記述が得意な人",
      "共テで高得点を取れる人",
      "心理学に関心がある文系"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/gendaishisu/index.html"
    ]
  },
  {
    "id": "omu-gs-psy-rs",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "現代システム科学域 心理学類（理・数型）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "心理学類 理・数型",
    "quota": 10,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 60,
    "kyoteRate": 75,
    "bairitsu": 3.5,
    "bairitsuYear": 2026,
    "totalMax": 810,
    "kyoteMax": 410,
    "nijiMax": 400,
    "kyoteBreakdown": "国100 数100 英100（R75/L25） 地公50 理50 情報10",
    "kyoteNote": "",
    "nijiBreakdown": "数学200（Ⅰ・Ⅱ・A・B・C）・理科200（1科目）",
    "nijiNote": "2次英語なし",
    "results": [
      {
        "year": 2026,
        "min": 560.05,
        "avg": 604.86
      },
      {
        "year": 2025,
        "min": 579.4,
        "avg": 629.7
      }
    ],
    "suitedFor": [
      "2次は数学・理科で受けたい人",
      "英語の2次試験を避けたい人",
      "心理学を理系視点で学びたい人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格最低点・平均点はKei-Net掲載値（総合点）",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/gendaishisu/index.html"
    ]
  },
  {
    "id": "omu-gs-unit-em",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "現代システム科学域 学域単位募集（英・数型）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学域単位募集 英・数型",
    "quota": 5,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 71,
    "bairitsu": 4.6,
    "bairitsuYear": 2026,
    "totalMax": 925,
    "kyoteMax": 475,
    "nijiMax": 450,
    "kyoteBreakdown": "国100 数100 英100（R75/L25） 地公50 理100 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学250（Ⅰ〜Ⅲ・A〜C）・英語200",
    "nijiNote": "入学後に学類を選択（詳細は要項で確認）",
    "results": [],
    "suitedFor": [
      "2次の数学・英語で勝負したい人",
      "入学後に専攻を決めたい人",
      "文理融合で幅広く学びたい人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格者が5名以下のため合格最低点・平均点は非公表",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "none"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/gendaishisu/index.html"
    ]
  },
  {
    "id": "omu-gs-unit-ej",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "現代システム科学域 学域単位募集（英・国型）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学域単位募集 英・国型",
    "quota": 5,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 71,
    "bairitsu": 9.2,
    "bairitsuYear": 2026,
    "totalMax": 875,
    "kyoteMax": 475,
    "nijiMax": 400,
    "kyoteBreakdown": "国100 数100 英100（R75/L25） 地公100（2科目） 理50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "国語200・英語200",
    "nijiNote": "入学後に学類を選択（詳細は要項で確認）",
    "results": [],
    "suitedFor": [
      "2次の国語・英語記述が得意な人",
      "入学後に専攻を決めたい人",
      "文理融合で幅広く学びたい人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格者が5名以下のため合格最低点・平均点は非公表",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "none"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/gendaishisu/index.html"
    ]
  },
  {
    "id": "omu-gs-unit-ee",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "現代システム科学域 学域単位募集（英・小論型）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "学域単位募集 英・小論型",
    "quota": 5,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 55,
    "kyoteRate": 71,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 875,
    "kyoteMax": 475,
    "nijiMax": 400,
    "kyoteBreakdown": "国100 数100 英100（R75/L25） 地公100（2科目） 理50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "英語200・小論文200",
    "nijiNote": "入学後に学類を選択（詳細は要項で確認）",
    "results": [],
    "suitedFor": [
      "小論文で考えを表現できる人",
      "入学後に専攻を決めたい人",
      "2次は英語と小論文で受けたい人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格者が5名以下のため合格最低点・平均点は非公表",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "none"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/gendaishisu/index.html"
    ]
  },
  {
    "id": "omu-gs-unit-rs",
    "univ": "大阪公立大学",
    "univShort": "大公大",
    "faculty": "現代システム科学域 学域単位募集（理・数型）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "学域単位募集 理・数型",
    "quota": 5,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 55,
    "kyoteRate": 70,
    "bairitsu": 7,
    "bairitsuYear": 2026,
    "totalMax": 825,
    "kyoteMax": 425,
    "nijiMax": 400,
    "kyoteBreakdown": "国100 数100 英100（R75/L25） 地公50 理50 情報25",
    "kyoteNote": "",
    "nijiBreakdown": "数学200（Ⅰ・Ⅱ・A・B・C）・理科200（1科目）",
    "nijiNote": "入学後に学類を選択（詳細は要項で確認）",
    "results": [],
    "suitedFor": [
      "2次は数学・理科で受けたい人",
      "入学後に専攻を決めたい人",
      "英語の2次試験を避けたい人"
    ],
    "footnotes": [
      "配点・募集人員はマナビジョン掲載の2027年度入試情報（総合満点はKei-Net入試結果の配点と一致）。最新の選抜要項で要確認",
      "合格者が5名以下のため合格最低点・平均点は非公表",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）",
      "2段階選抜あり（基準は要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "none"
    },
    "sources": [
      "https://search.keinet.ne.jp/1615/general/border_rate",
      "https://search.keinet.ne.jp/1615/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1205/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2178/nyushi/gendaishisu/index.html"
    ]
  },
  {
    "id": "tmu-hss",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "人文社会学部 人間社会学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "人間社会学科 前期",
    "quota": 70,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 3.5,
    "bairitsuYear": 2026,
    "totalMax": 1310,
    "kyoteMax": 850,
    "nijiMax": 460,
    "kyoteBreakdown": "国100 英300（R240/L60） 地公・数から3科目300 理100 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "国語150・数学または地歴200・小論文100・調査書等10",
    "nijiNote": "小論文あり・国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 949.5,
        "avg": 986.45
      },
      {
        "year": 2025,
        "min": 956.7,
        "avg": 1000.78
      }
    ],
    "suitedFor": [
      "共テ英語で高得点を取れる人",
      "小論文・国語記述が得意な人",
      "社会学・心理・教育に関心がある人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約6倍（令和8年度募集要項）",
      "2次満点には調査書等の点数を含む（令和8年度募集要項）",
      "共テ・個別・調査書等の満点は令和8年度募集要項の配点（総合満点はKei-Net入試結果と一致）。科目別内訳・募集人員はマナビジョン掲載の2027年度入試情報",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/jinbunshakai/index.html"
    ]
  },
  {
    "id": "tmu-econ-math",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "経済経営学部 経済経営学科（数理区分）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "経済経営学科 前期 数理区分",
    "quota": 20,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 75,
    "bairitsu": 3.8,
    "bairitsuYear": 2026,
    "totalMax": 960,
    "kyoteMax": 550,
    "nijiMax": 410,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公100（1科目） 理100（1科目） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学300（Ⅰ〜Ⅲ・A〜C）・英語100・調査書等10",
    "nijiNote": "2次数学の比重が大きい（数Ⅲまで）",
    "results": [
      {
        "year": 2026,
        "min": 699.4,
        "avg": 732.31
      },
      {
        "year": 2025,
        "min": 679.8,
        "avg": 728.85
      }
    ],
    "suitedFor": [
      "2次数学（数Ⅲまで）で稼げる人",
      "数理的に経済・経営を学びたい人",
      "国語の2次試験を避けたい人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約6倍（令和8年度募集要項）",
      "2次満点には調査書等の点数を含む（令和8年度募集要項）",
      "共テ・個別・調査書等の満点は令和8年度募集要項の配点（総合満点はKei-Net入試結果と一致）。科目別内訳・募集人員はマナビジョン掲載の2027年度入試情報",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/keizaikeiei/index.html"
    ]
  },
  {
    "id": "tmu-sci-math",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "理学部 数理科学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "数理科学科 前期",
    "quota": 25,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 60,
    "kyoteRate": 71,
    "bairitsu": 4.5,
    "bairitsuYear": 2026,
    "totalMax": 1105,
    "kyoteMax": 500,
    "nijiMax": 605,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公50 理100（2科目） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学400（Ⅰ〜Ⅲ・A〜C）・理科200（1科目）・調査書等5",
    "nijiNote": "2次英語なし・数学の比重が大きい",
    "results": [
      {
        "year": 2026,
        "min": 752,
        "avg": 802.47
      },
      {
        "year": 2025,
        "min": 792.6,
        "avg": 822.96
      }
    ],
    "suitedFor": [
      "2次数学で大きく稼げる人",
      "英語の2次試験を避けたい人",
      "数学を専門的に学びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約6倍（令和8年度募集要項）",
      "2次満点には調査書等の点数を含む（令和8年度募集要項）",
      "共テ・個別・調査書等の満点は令和8年度募集要項の配点（総合満点はKei-Net入試結果と一致）。科目別内訳・募集人員はマナビジョン掲載の2027年度入試情報",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/ri/index.html"
    ]
  },
  {
    "id": "tmu-sci-phys",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "理学部 物理学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "物理学科 前期",
    "quota": 24,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 76,
    "bairitsu": 4.7,
    "bairitsuYear": 2026,
    "totalMax": 1205,
    "kyoteMax": 600,
    "nijiMax": 605,
    "kyoteBreakdown": "国100 数100 英200（R160/L40） 地公50 理100（物理必須・2科目） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学200・理科400（物理必須＋1科目）・調査書等5",
    "nijiNote": "2次英語なし・理科の比重が大きい",
    "results": [
      {
        "year": 2026,
        "min": 823.3,
        "avg": 875.32
      },
      {
        "year": 2025,
        "min": 858.8,
        "avg": 903.23
      }
    ],
    "suitedFor": [
      "2次の物理で大きく稼げる人",
      "共テ英語で得点できる人",
      "物理学を専門的に学びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約6倍（令和8年度募集要項）",
      "2次満点には調査書等の点数を含む（令和8年度募集要項）",
      "共テ・個別・調査書等の満点は令和8年度募集要項の配点（総合満点はKei-Net入試結果と一致）。科目別内訳・募集人員はマナビジョン掲載の2027年度入試情報",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/ri/index.html"
    ]
  },
  {
    "id": "tmu-sci-chem",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "理学部 化学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "化学科 前期",
    "quota": 28,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 55,
    "kyoteRate": 70,
    "bairitsu": 3,
    "bairitsuYear": 2026,
    "totalMax": 1305,
    "kyoteMax": 500,
    "nijiMax": 805,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公50 理100（2科目） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学200・英語200・理科400（化学必須＋1科目）・調査書等5",
    "nijiNote": "2次比率が約6割",
    "results": [
      {
        "year": 2026,
        "min": 816.5,
        "avg": 896.92
      },
      {
        "year": 2025,
        "min": 851.8,
        "avg": 905.43
      }
    ],
    "suitedFor": [
      "2次の化学で稼げる人",
      "共テ失点を2次で挽回したい人",
      "化学を専門的に学びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約6倍（令和8年度募集要項）",
      "2次満点には調査書等の点数を含む（令和8年度募集要項）",
      "共テ・個別・調査書等の満点は令和8年度募集要項の配点（総合満点はKei-Net入試結果と一致）。科目別内訳・募集人員はマナビジョン掲載の2027年度入試情報",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）",
      "マナビジョンの注記では化学科の個別理科内訳に表の値と異なる記載あり（要項で確認）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/ri/index.html"
    ]
  },
  {
    "id": "tmu-sci-bio",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "理学部 生命科学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "生命科学科 前期",
    "quota": 20,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 55,
    "kyoteRate": 71,
    "bairitsu": 3.8,
    "bairitsuYear": 2026,
    "totalMax": 1305,
    "kyoteMax": 500,
    "nijiMax": 805,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公50 理100（2科目） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学200・英語200・理科400（2科目）・調査書等5",
    "nijiNote": "2次比率が約6割",
    "results": [
      {
        "year": 2026,
        "min": 835.3,
        "avg": 875.43
      },
      {
        "year": 2025,
        "min": 831.8,
        "avg": 893.1
      }
    ],
    "suitedFor": [
      "2次の理科2科目で稼げる人",
      "共テ失点を2次で挽回したい人",
      "生命科学を専門的に学びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約6倍（令和8年度募集要項）",
      "2次満点には調査書等の点数を含む（令和8年度募集要項）",
      "共テ・個別・調査書等の満点は令和8年度募集要項の配点（総合満点はKei-Net入試結果と一致）。科目別内訳・募集人員はマナビジョン掲載の2027年度入試情報",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/ri/index.html"
    ]
  },
  {
    "id": "tmu-ues-geo",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "都市環境学部 地理環境学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "地理環境学科 前期",
    "quota": 16,
    "quotaNote": "2027年度募集人員（マナビジョン）。2026年度は17人",
    "hensachi": 55,
    "kyoteRate": 72,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 1105,
    "kyoteMax": 550,
    "nijiMax": 555,
    "kyoteBreakdown": "国100 数100 英150（R100/L50） 地公50 理100 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学150・英語100（個別50＋共テ英語/英語資格50）・地理と理科から2科目300・調査書等5",
    "nijiNote": "個別英語の一部は共テ英語の換算点または大学指定の英語資格から選択",
    "results": [
      {
        "year": 2026,
        "min": 699.5,
        "avg": 767.45
      },
      {
        "year": 2025,
        "min": 737.33,
        "avg": 793.09
      }
    ],
    "suitedFor": [
      "2次で地理を使いたい理系",
      "数学・理科をバランスよく取れる人",
      "地理学・地球環境に関心がある人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約6倍（令和8年度募集要項）",
      "2次満点には調査書等の点数を含む（令和8年度募集要項）",
      "共テ・個別・調査書等の満点は令和8年度募集要項の配点（総合満点はKei-Net入試結果と一致）。科目別内訳・募集人員はマナビジョン掲載の2027年度入試情報",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/toshikankyou/index.html"
    ]
  },
  {
    "id": "tmu-ues-civil",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "都市環境学部 都市基盤環境学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "都市基盤環境学科 前期",
    "quota": 26,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 55,
    "kyoteRate": 72,
    "bairitsu": 3.1,
    "bairitsuYear": 2026,
    "totalMax": 1650,
    "kyoteMax": 1000,
    "nijiMax": 650,
    "kyoteBreakdown": "国150 数300 英150（R75/L75） 理300（物理・化学） 情報100",
    "kyoteNote": "",
    "nijiBreakdown": "数学200・英語200（個別100＋共テ英語/英語資格100）・理科200（物理または化学）・調査書等50",
    "nijiNote": "共テ比率が約6割・地歴公民なし",
    "results": [
      {
        "year": 2026,
        "min": 1142.25,
        "avg": 1189
      }
    ],
    "suitedFor": [
      "共テ数学・理科で高得点の人",
      "地歴公民を使わずに受けたい人",
      "道路・橋・防災に関心がある人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約6倍（令和8年度募集要項）",
      "2次満点には調査書等の点数を含む（令和8年度募集要項）",
      "共テ・個別・調査書等の満点は令和8年度募集要項の配点（総合満点はKei-Net入試結果と一致）。科目別内訳・募集人員はマナビジョン掲載の2027年度入試情報",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）",
      "2025年度は満点1605（合格最低1117.50/平均1193.94、Kei-Net）で配点が異なるため比較対象外"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/toshikankyou/index.html"
    ]
  },
  {
    "id": "tmu-ues-arch",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "都市環境学部 建築学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "建築学科 前期",
    "quota": 27,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 60,
    "kyoteRate": 75,
    "bairitsu": 5.2,
    "bairitsuYear": 2026,
    "totalMax": 1055,
    "kyoteMax": 500,
    "nijiMax": 555,
    "kyoteBreakdown": "国100 数100 英150（R100/L50） 理100 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学200・英語150（個別100＋共テ英語/英語資格50）・理科200（物理）・調査書等5",
    "nijiNote": "共テ地歴公民なし・個別英語の一部は共テ英語の換算点または大学指定の英語資格から選択",
    "results": [
      {
        "year": 2026,
        "min": 769.5,
        "avg": 804.69
      },
      {
        "year": 2025,
        "min": 793.66,
        "avg": 834.41
      }
    ],
    "suitedFor": [
      "2次の数学・物理で稼げる人",
      "地歴公民を使わずに受けたい人",
      "建築設計・デザインに関心がある人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約6倍（令和8年度募集要項）",
      "2次満点には調査書等の点数を含む（令和8年度募集要項）",
      "共テ・個別・調査書等の満点は令和8年度募集要項の配点（総合満点はKei-Net入試結果と一致）。科目別内訳・募集人員はマナビジョン掲載の2027年度入試情報",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/toshikankyou/index.html"
    ]
  },
  {
    "id": "tmu-ues-chem",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "都市環境学部 環境応用化学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "環境応用化学科 前期",
    "quota": 25,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 55,
    "kyoteRate": 72,
    "bairitsu": 3.3,
    "bairitsuYear": 2026,
    "totalMax": 1000,
    "kyoteMax": 450,
    "nijiMax": 550,
    "kyoteBreakdown": "国70 数100 英150（R120/L30） 理100 情報30",
    "kyoteNote": "",
    "nijiBreakdown": "数学150・英語80（個別50＋共テ英語/英語資格30）・理科300・調査書等20",
    "nijiNote": "2次理科の比重が大きい・共テ地歴公民なし",
    "results": [
      {
        "year": 2026,
        "min": 683.13,
        "avg": 716.73
      },
      {
        "year": 2025,
        "min": 690.05,
        "avg": 741.36
      }
    ],
    "suitedFor": [
      "2次の理科（化学）で稼げる人",
      "地歴公民を使わずに受けたい人",
      "環境・エネルギー化学に関心"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約6倍（令和8年度募集要項）",
      "2次満点には調査書等の点数を含む（令和8年度募集要項）",
      "共テ・個別・調査書等の満点は令和8年度募集要項の配点（総合満点はKei-Net入試結果と一致）。科目別内訳・募集人員はマナビジョン掲載の2027年度入試情報",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/toshikankyou/index.html"
    ]
  },
  {
    "id": "tmu-ues-tour",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "都市環境学部 観光科学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "観光科学科 前期",
    "quota": 18,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 55,
    "kyoteRate": 75,
    "bairitsu": 3.1,
    "bairitsuYear": 2026,
    "totalMax": 1270,
    "kyoteMax": 650,
    "nijiMax": 620,
    "kyoteBreakdown": "国100 数100 英250（R150/L100） 地公50 理100 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学200・英語200・地理または理科200・調査書等20",
    "nijiNote": "共テ英語の配点が大きい",
    "results": [
      {
        "year": 2026,
        "min": 855,
        "avg": 916.74
      },
      {
        "year": 2025,
        "min": 825.5,
        "avg": 866.36
      }
    ],
    "suitedFor": [
      "共テ英語で高得点を取れる人",
      "2次で地理か理科を選びたい人",
      "観光を科学的に学びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約6倍（令和8年度募集要項）",
      "2次満点には調査書等の点数を含む（令和8年度募集要項）",
      "共テ・個別・調査書等の満点は令和8年度募集要項の配点（総合満点はKei-Net入試結果と一致）。科目別内訳・募集人員はマナビジョン掲載の2027年度入試情報",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/toshikankyou/index.html"
    ]
  },
  {
    "id": "tmu-ues-policy-bun",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "都市環境学部 都市政策科学科（文系区分）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "都市政策科学科 文系区分 前期",
    "quota": 20,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 60,
    "kyoteRate": 75,
    "bairitsu": 3.3,
    "bairitsuYear": 2026,
    "totalMax": 955,
    "kyoteMax": 550,
    "nijiMax": 405,
    "kyoteBreakdown": "国100 数100 英150（R100/L50） 地公100 理50 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "国語150・英語100・数学または地歴150・調査書等5",
    "nijiNote": "国語記述あり",
    "results": [
      {
        "year": 2026,
        "min": 653.5,
        "avg": 692.2
      },
      {
        "year": 2025,
        "min": 660,
        "avg": 693.93
      }
    ],
    "suitedFor": [
      "国語記述で得点できる人",
      "2次で数学か地歴を選びたい人",
      "都市政策・行政に関心がある人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約6倍（令和8年度募集要項）",
      "2次満点には調査書等の点数を含む（令和8年度募集要項）",
      "共テ・個別・調査書等の満点は令和8年度募集要項の配点（総合満点はKei-Net入試結果と一致）。科目別内訳・募集人員はマナビジョン掲載の2027年度入試情報",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/toshikankyou/index.html"
    ]
  },
  {
    "id": "tmu-ues-policy-ri",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "都市環境学部 都市政策科学科（理系区分）",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "都市政策科学科 理系区分 前期",
    "quota": 10,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 52.5,
    "kyoteRate": 68,
    "bairitsu": 3.5,
    "bairitsuYear": 2026,
    "totalMax": 955,
    "kyoteMax": 550,
    "nijiMax": 405,
    "kyoteBreakdown": "国100 数100 英150（R100/L50） 地公50 理100 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学200・英語100・地理または理科100・調査書等5",
    "nijiNote": "2次数学の比重が大きい",
    "results": [
      {
        "year": 2026,
        "min": 648,
        "avg": 669
      },
      {
        "year": 2025,
        "min": 612.5,
        "avg": 651.92
      }
    ],
    "suitedFor": [
      "2次数学で稼げる人",
      "理系から都市政策を学びたい人",
      "2次で地理か理科を選びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約6倍（令和8年度募集要項）",
      "2次満点には調査書等の点数を含む（令和8年度募集要項）",
      "共テ・個別・調査書等の満点は令和8年度募集要項の配点（総合満点はKei-Net入試結果と一致）。科目別内訳・募集人員はマナビジョン掲載の2027年度入試情報",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/toshikankyou/index.html"
    ]
  },
  {
    "id": "tmu-sd-ee",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "システムデザイン学部 電気電子工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "電気電子工学科 前期",
    "quota": 26,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 71,
    "bairitsu": 4.2,
    "bairitsuYear": 2026,
    "totalMax": 1110,
    "kyoteMax": 600,
    "nijiMax": 510,
    "kyoteBreakdown": "国100 数100 英200（R160/L40） 地公50 理100（物理必須） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学250・理科250（物理）・調査書等10",
    "nijiNote": "2次英語なし",
    "results": [
      {
        "year": 2026,
        "min": 776.2,
        "avg": 812.05
      },
      {
        "year": 2025,
        "min": 716.8,
        "avg": 796.21
      }
    ],
    "suitedFor": [
      "2次の数学・物理で稼げる人",
      "共テ英語は得意だが2次英語は避けたい人",
      "電気・電子工学に関心がある人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約6倍（令和8年度募集要項）",
      "2次満点には調査書等の点数を含む（令和8年度募集要項）",
      "共テ・個別・調査書等の満点は令和8年度募集要項の配点（総合満点はKei-Net入試結果と一致）。科目別内訳・募集人員はマナビジョン掲載の2027年度入試情報",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/shisutemu/index.html"
    ]
  },
  {
    "id": "tmu-sd-mech",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "システムデザイン学部 機械システム工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "機械システム工学科 前期",
    "quota": 40,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 68,
    "bairitsu": 3.7,
    "bairitsuYear": 2026,
    "totalMax": 1110,
    "kyoteMax": 500,
    "nijiMax": 610,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公50 理100（物理必須） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学200・英語200・理科200（物理）・調査書等10",
    "nijiNote": "2次比率が約55%",
    "results": [
      {
        "year": 2026,
        "min": 731.3,
        "avg": 777.71
      },
      {
        "year": 2025,
        "min": 726.2,
        "avg": 776.26
      }
    ],
    "suitedFor": [
      "2次の数学・物理で稼げる人",
      "共テ失点を2次で挽回したい人",
      "機械・ロボットに関心がある人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約6倍（令和8年度募集要項）",
      "2次満点には調査書等の点数を含む（令和8年度募集要項）",
      "共テ・個別・調査書等の満点は令和8年度募集要項の配点（総合満点はKei-Net入試結果と一致）。科目別内訳・募集人員はマナビジョン掲載の2027年度入試情報",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/shisutemu/index.html"
    ]
  },
  {
    "id": "tmu-sd-aero",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "システムデザイン学部 航空宇宙システム工学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "航空宇宙システム工学科 前期",
    "quota": 26,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 57.5,
    "kyoteRate": 73,
    "bairitsu": 4.3,
    "bairitsuYear": 2026,
    "totalMax": 1255,
    "kyoteMax": 500,
    "nijiMax": 755,
    "kyoteBreakdown": "国100 数100 英100（R60/L40） 地公50 理100（物理必須） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学250・英語250（個別150＋共テ英語/英語資格100）・理科250（物理）・調査書等5",
    "nijiNote": "2次比率が約6割・個別英語の一部は共テ英語の換算点または大学指定の英語資格から選択",
    "results": [
      {
        "year": 2026,
        "min": 879.4,
        "avg": 932.25
      },
      {
        "year": 2025,
        "min": 849.3,
        "avg": 896.58
      }
    ],
    "suitedFor": [
      "2次の数・英・物理で稼げる人",
      "英語資格を持っている人",
      "航空機・宇宙機に関心がある人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約6倍（令和8年度募集要項）",
      "2次満点には調査書等の点数を含む（令和8年度募集要項）",
      "共テ・個別・調査書等の満点は令和8年度募集要項の配点（総合満点はKei-Net入試結果と一致）。科目別内訳・募集人員はマナビジョン掲載の2027年度入試情報",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/shisutemu/index.html"
    ]
  },
  {
    "id": "tmu-sd-ia",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "システムデザイン学部 インダストリアルアート学科",
    "category": "理系",
    "isMedical": false,
    "quotaLabel": "インダストリアルアート学科 前期",
    "quota": 30,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 55,
    "kyoteRate": 71,
    "bairitsu": 3.6,
    "bairitsuYear": 2026,
    "totalMax": 960,
    "kyoteMax": 450,
    "nijiMax": 510,
    "kyoteBreakdown": "国100 数100 英100（R75/L25） 理100 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学200・英語100（個別50＋共テ英語/英語資格50）・実技200・調査書等10",
    "nijiNote": "実技試験あり・共テ地歴公民なし",
    "results": [
      {
        "year": 2026,
        "min": 660.62,
        "avg": 724.43
      },
      {
        "year": 2025,
        "min": 661.12,
        "avg": 712.46
      }
    ],
    "suitedFor": [
      "デッサン等の実技に自信がある人",
      "数学も得点源にできる人",
      "デザイン・メディアに関心がある人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約6倍（令和8年度募集要項）",
      "2次満点には調査書等の点数を含む（令和8年度募集要項）",
      "共テ・個別・調査書等の満点は令和8年度募集要項の配点（総合満点はKei-Net入試結果と一致）。科目別内訳・募集人員はマナビジョン掲載の2027年度入試情報",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/shisutemu/index.html"
    ]
  },
  {
    "id": "tmu-hw-nurs",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "健康福祉学部 看護学科",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "看護学科 前期",
    "quota": 35,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": null,
    "kyoteRate": 68,
    "bairitsu": 1.9,
    "bairitsuYear": 2026,
    "totalMax": 853,
    "kyoteMax": 750,
    "nijiMax": 103,
    "kyoteBreakdown": "国100 数200 英200（R100/L100） 地公100 理100（逆算） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "英語50（共テ英語または英語資格）・面接50・調査書等3",
    "nijiNote": "共テ比率が約88%・面接あり",
    "results": [
      {
        "year": 2026,
        "min": 598.25,
        "avg": 631.41
      },
      {
        "year": 2025,
        "min": 605.5,
        "avg": 642.69
      }
    ],
    "suitedFor": [
      "共テで高得点を取れる人",
      "面接で看護への思いを話せる人",
      "都内で看護を学びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約5倍（令和8年度募集要項）",
      "2次満点には調査書等の点数を含む（令和8年度募集要項）",
      "共テ・個別・調査書等の満点は令和8年度募集要項の配点（総合満点はKei-Net入試結果と一致）。科目別内訳・募集人員はマナビジョン掲載の2027年度入試情報",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）",
      "看護・理学療法・作業療法の共テ理科の配点はマナビジョンで空欄。共テ合計からの逆算値",
      "河合塾のボーダー偏差値は設定なし（共テ得点率のみ）",
      "面接の成績が一定水準に達しない場合は不合格（令和8年度募集要項）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/kenkoufukushi/index.html"
    ]
  },
  {
    "id": "tmu-hw-pt",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "健康福祉学部 理学療法学科",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "理学療法学科 前期",
    "quota": 18,
    "quotaNote": "2027年度募集人員（マナビジョン）。2026年度は20人",
    "hensachi": null,
    "kyoteRate": 71,
    "bairitsu": 2.1,
    "bairitsuYear": 2026,
    "totalMax": 860,
    "kyoteMax": 700,
    "nijiMax": 160,
    "kyoteBreakdown": "国100 数200 英150（R75/L75） 地公100 理100（逆算） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "英語50（共テ英語または英語資格）・面接100・調査書等10",
    "nijiNote": "共テ比率が約8割・面接あり",
    "results": [
      {
        "year": 2026,
        "min": 620.5,
        "avg": 648.92
      },
      {
        "year": 2025,
        "min": 619,
        "avg": 666.3
      }
    ],
    "suitedFor": [
      "共テで高得点を取れる人",
      "面接で志望動機を語れる人",
      "理学療法士を目指す人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約5倍（令和8年度募集要項）",
      "2次満点には調査書等の点数を含む（令和8年度募集要項）",
      "共テ・個別・調査書等の満点は令和8年度募集要項の配点（総合満点はKei-Net入試結果と一致）。科目別内訳・募集人員はマナビジョン掲載の2027年度入試情報",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）",
      "看護・理学療法・作業療法の共テ理科の配点はマナビジョンで空欄。共テ合計からの逆算値",
      "河合塾のボーダー偏差値は設定なし（共テ得点率のみ）",
      "面接の成績が一定水準に達しない場合は不合格（令和8年度募集要項）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/kenkoufukushi/index.html"
    ]
  },
  {
    "id": "tmu-hw-ot",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "健康福祉学部 作業療法学科",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "作業療法学科 前期",
    "quota": 15,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": null,
    "kyoteRate": 64,
    "bairitsu": 2.4,
    "bairitsuYear": 2026,
    "totalMax": 998,
    "kyoteMax": 790,
    "nijiMax": 208,
    "kyoteBreakdown": "国150 数200 英200（R100/L100） 地公100 理100（逆算） 情報40",
    "kyoteNote": "",
    "nijiBreakdown": "英語50（共テ英語または英語資格）・面接150・調査書等8",
    "nijiNote": "共テ比率が約8割・面接あり",
    "results": [
      {
        "year": 2026,
        "min": 690.49,
        "avg": 712.73
      },
      {
        "year": 2025,
        "min": 681.85,
        "avg": 715.78
      }
    ],
    "suitedFor": [
      "共テで安定して得点できる人",
      "面接で志望動機を語れる人",
      "作業療法士を目指す人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約5倍（令和8年度募集要項）",
      "2次満点には調査書等の点数を含む（令和8年度募集要項）",
      "共テ・個別・調査書等の満点は令和8年度募集要項の配点（総合満点はKei-Net入試結果と一致）。科目別内訳・募集人員はマナビジョン掲載の2027年度入試情報",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）",
      "看護・理学療法・作業療法の共テ理科の配点はマナビジョンで空欄。共テ合計からの逆算値",
      "河合塾のボーダー偏差値は設定なし（共テ得点率のみ）",
      "面接の成績が一定水準に達しない場合は不合格（令和8年度募集要項）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/kenkoufukushi/index.html"
    ]
  },
  {
    "id": "tmu-hw-rad",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "健康福祉学部 放射線学科",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "放射線学科 前期",
    "quota": 22,
    "quotaNote": "2027年度募集人員（マナビジョン）",
    "hensachi": 52.5,
    "kyoteRate": 68,
    "bairitsu": 3.3,
    "bairitsuYear": 2026,
    "totalMax": 1010,
    "kyoteMax": 700,
    "nijiMax": 310,
    "kyoteBreakdown": "国100 数200 英150（R100/L50） 理200（2科目） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学100（Ⅰ〜Ⅲ・A〜C）・英語50（共テ英語または英語資格）・面接150・調査書等10",
    "nijiNote": "面接あり・共テ地歴公民なし",
    "results": [
      {
        "year": 2026,
        "min": 712.7,
        "avg": 754.6
      },
      {
        "year": 2025,
        "min": 714.33,
        "avg": 772.27
      }
    ],
    "suitedFor": [
      "共テ数学・理科で稼げる人",
      "面接で志望動機を語れる人",
      "診療放射線技師を目指す人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約5倍（令和8年度募集要項）",
      "2次満点には調査書等の点数を含む（令和8年度募集要項）",
      "共テ・個別・調査書等の満点は令和8年度募集要項の配点（総合満点はKei-Net入試結果と一致）。科目別内訳・募集人員はマナビジョン掲載の2027年度入試情報",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）",
      "面接の成績が一定水準に達しない場合は不合格（令和8年度募集要項）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/kenkoufukushi/index.html"
    ]
  },
  {
    "id": "tmu-law",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "法学部 法学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "法学科 前期",
    "quota": 150,
    "quotaNote": "マナビジョン 2027年度",
    "hensachi": 60,
    "kyoteRate": 81,
    "bairitsu": 1.8,
    "bairitsuYear": 2026,
    "totalMax": 1060,
    "kyoteMax": 600,
    "nijiMax": 460,
    "kyoteBreakdown": "国200 数200（ⅠA/ⅡBCから1） 英200（R160/L40） 地公200（1科目）",
    "kyoteNote": "3教科型（理科・情報なし）",
    "nijiBreakdown": "国語150・英語150・数学または地歴150・調査書等10",
    "nijiNote": "数学と地歴から1つ選択",
    "results": [
      {
        "year": 2026,
        "min": 771.9,
        "avg": 814.62
      },
      {
        "year": 2025,
        "min": 779,
        "avg": 821.39
      }
    ],
    "suitedFor": [
      "共テ少科目型で高得点を取れる人",
      "2次で地歴か数学を選びたい人",
      "都内で法学を学びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約6倍（令和8年度募集要項）",
      "2次満点には調査書等10点を含む（令和8年度募集要項）",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）",
      "2026年度は志願者1196・受験者626"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/hou/index.html"
    ]
  },
  {
    "id": "tmu-hum",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "人文社会学部 人文学科",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "人文学科 前期",
    "quota": 48,
    "quotaNote": "マナビジョン 2027年度",
    "hensachi": 60,
    "kyoteRate": 78,
    "bairitsu": 3.1,
    "bairitsuYear": 2026,
    "totalMax": 1310,
    "kyoteMax": 850,
    "nijiMax": 460,
    "kyoteBreakdown": "国100 英300（R240/L60） 地公・数から3科目300 理100 情報50",
    "kyoteNote": "英語の比重が大きい",
    "nijiBreakdown": "国語150・数学または地歴200・小論文100・調査書等10",
    "nijiNote": "小論文あり",
    "results": [
      {
        "year": 2026,
        "min": 946.6,
        "avg": 985.76
      },
      {
        "year": 2025,
        "min": 968,
        "avg": 1006.3
      }
    ],
    "suitedFor": [
      "共テ英語で高得点を取れる人",
      "小論文・国語記述が得意な人",
      "共テ重視型の入試が合う人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約6倍（令和8年度募集要項）",
      "2次満点には調査書等10点を含む（令和8年度募集要項）",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/jinbunshakai/index.html"
    ]
  },
  {
    "id": "tmu-econ",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "経済経営学部 経済経営学科（一般区分）",
    "category": "文系",
    "isMedical": false,
    "quotaLabel": "経済経営学科 前期 一般区分",
    "quota": 100,
    "quotaNote": "別に数理区分あり（マナビジョン 2027年度）",
    "hensachi": 57.5,
    "kyoteRate": 74,
    "bairitsu": 3.5,
    "bairitsuYear": 2026,
    "totalMax": 910,
    "kyoteMax": 500,
    "nijiMax": 410,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公100（2科目） 理50 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "国語150・英語100・数学または地歴150・調査書等10",
    "nijiNote": "数学と地歴から1つ選択",
    "results": [
      {
        "year": 2026,
        "min": 624,
        "avg": 651.28
      },
      {
        "year": 2025,
        "min": 627.15,
        "avg": 654.68
      }
    ],
    "suitedFor": [
      "国語記述で得点できる人",
      "2次で地歴か数学を選びたい人",
      "共テ6教科で安定して取れる人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約6倍（令和8年度募集要項）",
      "2次満点には調査書等10点を含む（令和8年度募集要項）",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/keizaikeiei/index.html"
    ]
  },
  {
    "id": "tmu-cs",
    "univ": "東京都立大学",
    "univShort": "都立大",
    "faculty": "システムデザイン学部 情報科学科",
    "category": "情報",
    "isMedical": false,
    "quotaLabel": "情報科学科 前期",
    "quota": 40,
    "quotaNote": "マナビジョン 2027年度",
    "hensachi": 57.5,
    "kyoteRate": 73,
    "bairitsu": 3.8,
    "bairitsuYear": 2026,
    "totalMax": 1060,
    "kyoteMax": 450,
    "nijiMax": 610,
    "kyoteBreakdown": "国100 数100 英100（R80/L20） 地公50 理50（1科目） 情報50",
    "kyoteNote": "",
    "nijiBreakdown": "数学200・英語200（個別100＋共テ英語換算または外部英語検定100）・理科200・調査書等10",
    "nijiNote": "英語のうち100点は共テ英語または大学指定の英語資格を選択",
    "results": [
      {
        "year": 2026,
        "min": 755.7,
        "avg": 802.3
      },
      {
        "year": 2025,
        "min": 789.9,
        "avg": 831.02
      }
    ],
    "suitedFor": [
      "2次の数学・理科で稼げる人",
      "英語資格を持っている人",
      "情報科学を都内で学びたい人"
    ],
    "footnotes": [
      "第1段階選抜: 予告倍率 約6倍（令和8年度募集要項）",
      "2次満点には調査書等10点を含む（令和8年度募集要項）",
      "2次610点には英語の選択枠100点（共テ英語または外部検定）を含めて計上",
      "合格最低点・平均点・倍率はKei-Net掲載値（倍率＝受験者÷合格者）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1532/general/border_rate",
      "https://search.keinet.ne.jp/1532/general/exam_result",
      "https://www.tmu.ac.jp/assets/files/download/entrance/20251028_ippannsennbatsugakuseibosyuuyoukou.pdf",
      "https://manabi.benesse.ne.jp/daigaku/school/2079/nyushi/shisutemu/"
    ]
  },
  {
    "id": "kpum-med",
    "univ": "京都府立医科大学",
    "univShort": "京府医",
    "faculty": "医学部 医学科",
    "category": "医",
    "isMedical": true,
    "quotaLabel": "一般選抜 前期日程",
    "quota": 92,
    "quotaNote": "2027年度募集人員（河合塾掲載）",
    "hensachi": 65,
    "kyoteRate": 83,
    "bairitsu": 3.3,
    "bairitsuYear": 2026,
    "totalMax": 1100,
    "kyoteMax": 500,
    "nijiMax": 600,
    "kyoteBreakdown": "国100 地歴公民50(1科目) 数100 理100(2科目) 外100 情報50（計500）",
    "kyoteNote": "共テは500点満点",
    "nijiBreakdown": "数200・理200(2科目)・外200 ＋小論文・面接",
    "nijiNote": "小論文・面接あり（配点なし）。国語なし",
    "results": [
      {
        "year": 2026,
        "min": 750,
        "avg": 797.8
      },
      {
        "year": 2025,
        "min": 703,
        "avg": 763.4
      }
    ],
    "suitedFor": [
      "共テと2次をバランス良く取れる人",
      "数・理・英の記述が得意な人",
      "小論文・面接で適性を示せる人"
    ],
    "footnotes": [
      "第1段階選抜: 河合塾掲載では約3倍（2026年度は実施、2025年度は実施せず）",
      "小論文は面接の資料として調査書等と併せて用いる。面接の結果により、学力試験の成績にかかわらず不合格となることがある（パスナビ掲載の要項記載）",
      "合格最低点・平均点は1100点満点ベース（河合塾Kei-Net掲載、第2段階選抜合格者）",
      "志願倍率は2026年度の志願者数309人÷募集人員93人で算出"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1600/general/border_rate",
      "https://search.keinet.ne.jp/1600/general/exam_subject",
      "https://search.keinet.ne.jp/1600/general/exam_result",
      "https://passnavi.obunsha.co.jp/univ/1180/subject/?facultyID=005"
    ]
  },
  {
    "id": "kpum-nurs",
    "univ": "京都府立医科大学",
    "univShort": "京府医",
    "faculty": "医学部 看護学科",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "一般選抜 前期日程",
    "quota": 45,
    "quotaNote": "2027年度募集人員（河合塾掲載）",
    "hensachi": 50,
    "kyoteRate": 63,
    "bairitsu": 1.2,
    "bairitsuYear": 2026,
    "totalMax": 1300,
    "kyoteMax": 1000,
    "nijiMax": 300,
    "kyoteBreakdown": "国200 地歴公民100(1科目) 数200 理200 外200 情報100（計1000）",
    "kyoteNote": "共テは1000点満点（共テ比率が高い）",
    "nijiBreakdown": "外150・総合問題150 ＋面接",
    "nijiNote": "面接あり（配点なし）",
    "results": [
      {
        "year": 2026,
        "min": 813,
        "avg": 900.6
      },
      {
        "year": 2025,
        "min": 892,
        "avg": 948.6
      }
    ],
    "suitedFor": [
      "共テで高得点を安定して取れる人",
      "英語と総合問題で勝負したい人",
      "看護職を志望している人"
    ],
    "footnotes": [
      "第1段階選抜: 河合塾掲載では約3倍",
      "共テ科目別配点は河合塾掲載のみで確認。要項原本で要確認",
      "合格最低点・平均点は1300点満点ベース（河合塾Kei-Net掲載、第2段階選抜合格者）",
      "志願倍率は2026年度の志願者数54人÷募集人員45人で算出"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "unverified",
      "results": "secondary"
    },
    "sources": [
      "https://search.keinet.ne.jp/1600/general/border_rate",
      "https://search.keinet.ne.jp/1600/general/exam_subject",
      "https://search.keinet.ne.jp/1600/general/exam_result"
    ]
  },
  {
    "id": "naramed-nurs-region",
    "univ": "奈良県立医科大学",
    "univShort": "奈良医",
    "faculty": "医学部 看護学科（地域枠）",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "看護学科 前期 地域枠",
    "quota": 10,
    "quotaNote": "2026年度募集人員（大学公表）。一般枠40名とは別募集",
    "hensachi": null,
    "kyoteRate": 61,
    "bairitsu": 2.7,
    "bairitsuYear": 2026,
    "totalMax": 1000,
    "kyoteMax": 750,
    "nijiMax": 250,
    "kyoteBreakdown": "国200 数100(1科目) 理100(1科目) 外200(R150・L50) 情報50 地歴・公民100",
    "kyoteNote": "合計750点（共テ比率75%）",
    "nijiBreakdown": "小論文Ⅰ100・小論文Ⅱ50・面接100",
    "nijiNote": "2次は小論文2種・面接（面接に配点あり）",
    "results": [
      {
        "year": 2026,
        "min": 673.5,
        "avg": 697.8
      }
    ],
    "suitedFor": [
      "共テ中心で勝負したい人",
      "小論文・面接で意欲を伝えられる人",
      "奈良県の地域医療に貢献したい人"
    ],
    "footnotes": [
      "地域枠の出願要件・卒業後の勤務条件は募集要項で確認",
      "2次に学科試験がないため河合塾ボーダー偏差値の設定なし",
      "2段階選抜の予告あり（Kei-Net表示 10倍、基準は要項で確認）",
      "2026年度の最低点・平均点は大学公表（1000点満点。表の見出しが崩れており総合点と判断）。2025年度は未確認",
      "倍率は2026年度 志願者数27÷募集人員10（大学公表の人数から算出）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://search.keinet.ne.jp/1635/general/border_rate",
      "https://search.keinet.ne.jp/1635/general/exam_subject",
      "https://naramed-u.ac.jp/university/nyushijoho/kangogakka/documents/r8ippankekka.pdf"
    ]
  },
  {
    "id": "naramed-med",
    "univ": "奈良県立医科大学",
    "univShort": "奈良医",
    "faculty": "医学部 医学科（前期）",
    "category": "医",
    "isMedical": true,
    "quotaLabel": "医学科 前期日程",
    "quota": 22,
    "quotaNote": "2026年度前期の募集人員（後期日程は53名）",
    "hensachi": null,
    "kyoteRate": 86,
    "bairitsu": 2.2,
    "bairitsuYear": 2026,
    "totalMax": 1000,
    "kyoteMax": 900,
    "nijiMax": 100,
    "kyoteBreakdown": "国100 数200 理300(2科目) 外200(R150 L50) 情報50 地歴・公民50",
    "kyoteNote": "合計900点（共テ比率90%）",
    "nijiBreakdown": "小論文100・面接",
    "nijiNote": "2次は小論文・面接のみ（学科試験なし）",
    "results": [
      {
        "year": 2026,
        "min": 835,
        "avg": 855.48
      },
      {
        "year": 2025,
        "min": 817,
        "avg": 859.9
      }
    ],
    "suitedFor": [
      "共テで9割前後を取れる人",
      "2次の学科試験を避けたい人",
      "小論文・面接に自信がある人"
    ],
    "footnotes": [
      "2次に学科試験がないため河合塾ボーダー偏差値の設定なし",
      "第1段階選抜を実施（Kei-Net表示 730/900・15倍、基準は要項で確認）",
      "2026年度の最低点・平均点は大学公表、2025年度はベネッセ掲載値",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/1250/difficulty/",
      "https://search.keinet.ne.jp/1635/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/1250/border/",
      "https://passnavi.obunsha.co.jp/univ/1250/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2220/nyushi/heikin/",
      "https://www.naramed-u.ac.jp/university/nyushijoho/igakuka/documents/20260427_ippansenbatukekka.pdf"
    ]
  },
  {
    "id": "naramed-nurs",
    "univ": "奈良県立医科大学",
    "univShort": "奈良医",
    "faculty": "医学部 看護学科（一般枠）",
    "category": "看護・保健",
    "isMedical": false,
    "quotaLabel": "看護学科 前期 一般枠",
    "quota": 40,
    "quotaNote": "2026年度募集人員。別に地域枠10名（2次配点が異なる）",
    "hensachi": null,
    "kyoteRate": 60,
    "bairitsu": 1.5,
    "bairitsuYear": 2026,
    "totalMax": 950,
    "kyoteMax": 750,
    "nijiMax": 200,
    "kyoteBreakdown": "国200 数100(1科目) 理100(1科目) 外200 情報50 地歴・公民100",
    "kyoteNote": "合計750点（共テ比率79%）",
    "nijiBreakdown": "小論文100・面接100",
    "nijiNote": "2次は小論文・面接（面接に配点あり）",
    "results": [
      {
        "year": 2026,
        "min": 613.5,
        "avg": 651.5
      },
      {
        "year": 2025,
        "min": 635,
        "avg": 676.3
      }
    ],
    "suitedFor": [
      "共テ中心で勝負したい人",
      "小論文・面接で意欲を伝えられる人",
      "看護職を目指す人"
    ],
    "footnotes": [
      "2次に学科試験がないため河合塾ボーダー偏差値の設定なし",
      "2段階選抜の予告あり（Kei-Net表示 5倍、基準は要項で確認）",
      "2026年度の最低点・平均点は大学公表、2025年度はベネッセ掲載値",
      "倍率は2026年度 志願者数÷募集人員（パスナビ掲載の人数から算出）"
    ],
    "flags": {
      "difficulty": "yobiko",
      "allocation": "official",
      "results": "official"
    },
    "sources": [
      "https://passnavi.obunsha.co.jp/univ/1250/difficulty/",
      "https://search.keinet.ne.jp/1635/general/exam_subject",
      "https://passnavi.obunsha.co.jp/univ/1250/border/",
      "https://passnavi.obunsha.co.jp/univ/1250/bairitsu/",
      "https://manabi.benesse.ne.jp/daigaku/school/2220/nyushi/heikin/",
      "https://naramed-u.ac.jp/university/nyushijoho/kangogakka/documents/r8ippankekka.pdf"
    ]
  }
];
// <<<DATA-END>>>

/* ========================================================================== */
/*  計算（すべてデータから動的に算出）                                          */
/* ========================================================================== */

export const COLOR_A = "#1E3A8A";
export const COLOR_B = "#0E7490";
export const COLOR_KYOTE = "#64748B";

const CONFIRMED: Flag[] = ["official", "yobiko", "secondary"];
export const isConfirmed = (f?: Flag | null) => !!f && CONFIRMED.includes(f);
export const FLAG_LABEL: Record<Flag, string> = {
  official: "公式確定値",
  yobiko: "予備校公表目安",
  secondary: "情報サイト掲載値",
  unverified: "参考値",
  none: "データなし",
};

export const isMed = (e: Entry) => e.isMedical || e.category === "医";

/** 2次比率（%）。満点が0なら null */
export function nijiRatio(e: Entry): number | null {
  const t = e.kyoteMax + e.nijiMax;
  if (!t) return null;
  return (e.nijiMax / t) * 100;
}

/** 最新年度の入試結果（最低点が入っているもの優先） */
export function latestResult(e: Entry): ExamResult | null {
  const rs = [...(e.results || [])].sort((a, b) => b.year - a.year);
  return rs.find((r) => r.min != null) ?? rs[0] ?? null;
}

export type ReqStatus = "ok" | "kyoteOnly" | "impossible" | "noKyote" | "noData";
export interface ReqResult {
  status: ReqStatus;
  points: number | null; // 2次で必要な点（補正前）
  pct: number | null; // 2次満点に対する必要割合（補正前）
  shownPoints: number | null; // 表示用（0〜2次満点に補正）
  shownPct: number | null;
}

/** 共テ得点率 rate(%) のとき、最低点に届くための2次必要点・必要割合 */
export function requiredNiji(e: Entry, ratePct: number, min?: number | null): ReqResult {
  const m = min === undefined ? latestResult(e)?.min ?? null : min;
  if (m == null || !e.nijiMax) return { status: "noData", points: null, pct: null, shownPoints: null, shownPct: null };
  const points = m - e.kyoteMax * (ratePct / 100);
  const pct = (points / e.nijiMax) * 100;
  let status: ReqStatus = e.kyoteMax === 0 ? "noKyote" : "ok";
  if (pct <= 0) status = "kyoteOnly";
  else if (pct > 100) status = "impossible";
  return {
    status,
    points,
    pct,
    shownPoints: Math.min(Math.max(points, 0), e.nijiMax),
    shownPct: Math.min(Math.max(pct, 0), 100),
  };
}

/** 共テで loss%（満点比）失点したときに2次で上乗せが必要な点と割合 */
export function lossRecovery(e: Entry, lossPct = 5): { points: number; pct: number | null } {
  const points = e.kyoteMax * (lossPct / 100);
  return { points, pct: e.nijiMax ? (points / e.nijiMax) * 100 : null };
}

/** 必要割合テーブルの行（%）。医学科を含むなら 90/85/80。目標%も必ず含める */
export function requiredRows(a: Entry | null, b: Entry | null, target: number): number[] {
  const med = (a && isMed(a)) || (b && isMed(b));
  const base = med ? [90, 85, 80] : [85, 80, 75];
  const set = new Set(base);
  set.add(target);
  return [...set].sort((x, y) => y - x);
}

const sign = (v: number, d = 1) => (v > 0 ? "+" : v < 0 ? "−" : "±") + Math.abs(v).toFixed(d);

/** 結論バーの自動文 */
export function conclusion(a: Entry, b: Entry) {
  const nameA = `${a.univShort}${a.faculty.replace(/\s+/g, "")}`;
  const nameB = `${b.univShort}${b.faculty.replace(/\s+/g, "")}`;
  const hd = a.hensachi != null && b.hensachi != null ? a.hensachi - b.hensachi : null;
  const kd = a.kyoteRate != null && b.kyoteRate != null ? a.kyoteRate - b.kyoteRate : null;
  const bd = a.bairitsu != null && b.bairitsu != null ? a.bairitsu - b.bairitsu : null;
  let winner: "A" | "B" | null = null;
  if (hd != null && hd !== 0) winner = hd > 0 ? "A" : "B";
  else if (kd != null && kd !== 0) winner = kd > 0 ? "A" : "B";
  const s = winner === "B" ? -1 : 1;
  const absH = hd == null ? null : Math.abs(hd);
  let degree = "が上";
  if (absH != null && winner) degree = absH >= 2.5 ? "が一段上" : absH > 0 ? "がやや上" : "がやや上（共テ基準）";
  const parts: string[] = [];
  if (hd != null) parts.push(`偏差値 ${sign(hd * s)}`);
  if (kd != null) parts.push(`共テ ${sign(kd * s, 0)}%`);
  if (bd != null) parts.push(`倍率 ${sign(bd * s)}`);
  const ra = nijiRatio(a), rb = nijiRatio(b);
  if (ra != null && rb != null) parts.push(`2次比率 ${ra.toFixed(1)}% vs ${rb.toFixed(1)}%`);
  return {
    winner,
    winnerName: winner === "A" ? nameA : winner === "B" ? nameB : null,
    lead: winner ? "総合難度は" : hd == null && kd == null ? "難易度データ不足のため判定保留" : "総合難度はほぼ同等",
    degree: winner ? degree : "",
    detail: parts.length ? `（${parts.join(" ／ ")}）` : "",
  };
}

/* ========================================================================== */
/*  表示ヘルパー                                                               */
/* ========================================================================== */

const fmtInt = (n: number) => n.toLocaleString("ja-JP");
const fmtPts = (n: number) => (Number.isInteger(n) ? fmtInt(n) : n.toLocaleString("ja-JP", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
const dash = "—";
const fmtLoss = (p: number) => (Math.abs(p * 10 - Math.round(p * 10)) < 1e-9 ? p.toFixed(1) : p.toFixed(2));

function Rich({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return <>{parts.map((p, i) => (i % 2 ? <strong key={i} className="font-bold">{p}</strong> : <React.Fragment key={i}>{p}</React.Fragment>))}</>;
}

function RefMark({ flag, className = "" }: { flag?: Flag; className?: string }) {
  if (isConfirmed(flag)) return null;
  return (
    <span
      className={`ml-1 inline-flex shrink-0 items-center rounded px-1.5 py-[1px] align-middle text-[10px] font-bold leading-4 ${className}`}
      style={{ background: "#FEF3C7", color: "#92400E" }}
      title="参考値（要項・最新年度データで要確認）"
    >
      {flag === "none" ? "データなし" : "参考値"}
    </span>
  );
}

const hostLabel = (u: string) => {
  try {
    const h = new URL(u).hostname;
    if (h.includes("keinet")) return "河合塾Kei-Net";
    if (h.includes("passnavi")) return "パスナビ";
    if (h.includes("benesse")) return "マナビジョン";
    if (h.includes("yozemi")) return "代ゼミ";
    if (h.includes("toshin")) return "東進";
    if (h.includes("sundai")) return "駿台";
    return h.replace(/^www\./, "");
  } catch {
    return u;
  }
};

function ratioLabel(r: number | null) {
  if (r == null) return "";
  if (r >= 75) return "（超・2次重視）";
  if (r >= 60) return "（2次重視）";
  if (r >= 45) return "（均衡型）";
  return "（共テ重視）";
}

function lossComment(pct: number | null) {
  if (pct == null) return "";
  if (pct === 0) return "共テは配点外";
  if (pct < 2.5) return "逆転が効きやすい";
  if (pct < 5) return "共テの貯金も効く";
  return "共テ逃げ切りが効く";
}

/* ========================================================================== */
/*  比較カード                                                                 */
/* ========================================================================== */

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-3 mt-8 flex items-center gap-2 text-[17px] font-bold text-slate-800 md:text-lg">
      <span className="inline-block h-5 w-[5px] rounded-sm bg-slate-700" />
      {children}
    </h2>
  );
}

function KpiCard({ e, color }: { e: Entry; color: string }) {
  const r = nijiRatio(e);
  const kw = e.kyoteMax + e.nijiMax ? (e.kyoteMax / (e.kyoteMax + e.nijiMax)) * 100 : 0;
  const boxes: [string, string][] = [
    ["偏差値", e.hensachi != null ? e.hensachi.toFixed(1) : dash],
    ["共テボーダー", e.kyoteRate != null ? `${e.kyoteRate}%` : dash],
    ["志願倍率", e.bairitsu != null ? `${e.bairitsu.toFixed(1)}倍` : dash],
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
      <div className="h-[6px]" style={{ background: color }} />
      <div className="p-4 md:p-6">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="text-[22px] font-bold leading-tight md:text-[26px]" style={{ color }}>
            {e.univ} {e.faculty}
          </h3>
          <span className="text-[13px] font-semibold text-slate-600">
            {e.quotaLabel}
            {e.quota != null ? `・${e.quota}名` : ""}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 md:gap-3">
          {boxes.map(([k, v]) => (
            <div key={k} className="rounded-xl border border-slate-200 px-1 py-3 text-center">
              <div className="text-[12px] font-semibold text-slate-500 md:text-[13px]">{k}</div>
              <div className="mt-1 text-[26px] font-bold leading-none md:text-[34px]" style={{ color }}>
                {v}
              </div>
            </div>
          ))}
        </div>
        {!isConfirmed(e.flags?.difficulty) && (
          <div className="mt-2 text-right text-[11px] text-amber-800">
            <RefMark flag={e.flags?.difficulty} /> 偏差値・共テ・倍率は要確認
          </div>
        )}
        <div className="mt-4 flex items-baseline justify-between text-[13px] font-bold text-slate-700 md:text-[14px]">
          <span>
            配点：{fmtInt(e.totalMax)}点満点
            <RefMark flag={e.flags?.allocation} />
          </span>
          <span>
            2次比率 <span style={{ color }}>{r != null ? `${r.toFixed(1)}%` : dash}</span>
          </span>
        </div>
        <div className="mt-2 flex h-7 w-full overflow-hidden rounded-full text-[12px] font-bold text-white">
          {e.kyoteMax > 0 && (
            <div className="flex items-center justify-center whitespace-nowrap" style={{ width: `${kw}%`, background: COLOR_KYOTE }}>
              {kw >= 12 ? `共テ${e.kyoteMax}` : ""}
            </div>
          )}
          <div className="flex flex-1 items-center justify-center whitespace-nowrap" style={{ background: color }}>
            2次 {e.nijiMax}点{ratioLabel(r)}
          </div>
        </div>
        {e.kyoteMax === 0 && <div className="mt-1 text-[11px] text-slate-500">共テは第1段階選抜のみ（配点外）</div>}
      </div>
    </div>
  );
}

function Cell({ main, sub }: { main: React.ReactNode; sub?: React.ReactNode }) {
  return (
    <>
      <div className="text-[14px] font-medium text-slate-800 md:text-[15px]">{main}</div>
      {sub ? <div className="mt-0.5 text-[12px] text-slate-500 md:text-[13px]">{sub}</div> : null}
    </>
  );
}

function headCell(color: string) {
  return { background: color, color: "#fff" };
}

function ResultCell({ e, year }: { e: Entry; year: number }) {
  const r = e.results?.find((x) => x.year === year);
  if (!r || r.min == null) return <Cell main={<span className="text-slate-400">{dash}（データなし）</span>} />;
  const t = e.totalMax;
  return (
    <Cell
      main={
        <>
          <b>
            {fmtPts(r.min)} / {fmtInt(t)}
          </b>
          （{((r.min / t) * 100).toFixed(1)}%）
        </>
      }
      sub={r.avg != null ? `平均 ${fmtPts(r.avg)}（${((r.avg / t) * 100).toFixed(1)}%）` : "平均 非公表"}
    />
  );
}

export function CompareCard({ a, b, target }: { a: Entry; b: Entry; target: number }) {
  const c = conclusion(a, b);
  const nameA = `${a.univShort} ${a.faculty}`;
  const nameB = `${b.univShort} ${b.faculty}`;
  const years = [...new Set([...(a.results || []), ...(b.results || [])].filter((r) => r.min != null).map((r) => r.year))]
    .sort((x, y) => y - x)
    .slice(0, 2);
  const la = latestResult(a), lb = latestResult(b);
  const rows = requiredRows(a, b, target);
  const lossA = lossRecovery(a), lossB = lossRecovery(b);
  const anyRef = [a, b].some((e) => !isConfirmed(e.flags?.difficulty) || !isConfirmed(e.flags?.allocation) || !isConfirmed(e.flags?.results));
  const reqYearLabel = la?.year && lb?.year ? (la.year === lb.year ? `${la.year}年度` : `${la.year}／${lb.year}年度`) : "最新年度";

  // 注意ストリップ
  const cautions: string[] = ["見た目の必要割合が近くても、問題難度・採点の厳しさに差がある点に注意"];
  if (c.winner && a.hensachi != null && b.hensachi != null)
    cautions[0] += `（偏差値は${c.winner === "A" ? nameA : nameB}が${Math.abs(a.hensachi - b.hensachi).toFixed(1)}高い）`;
  if (la && lb && la.year !== lb.year) cautions.push(`基準年度が異なります（${a.univShort} ${la.year}／${b.univShort} ${lb.year}）`);
  if (a.kyoteMax === 0 || b.kyoteMax === 0) cautions.push("共テ配点0の大学は、共テ得点率に関係なく2次のみで判定");
  const req2 = years[1];
  if (req2) {
    const ra = requiredNiji(a, rows.includes(80) ? 80 : target, a.results.find((r) => r.year === req2)?.min ?? null);
    if (ra.pct != null) cautions.push(`${req2}基準の共テ${rows.includes(80) ? 80 : target}%なら${a.univShort}2次は${ra.shownPct!.toFixed(1)}%`);
  }

  const reqCell = (e: Entry, rate: number, color: string) => {
    const r = requiredNiji(e, rate);
    if (r.status === "noData") return <span className="text-slate-400">最低点データなし</span>;
    if (r.status === "kyoteOnly")
      return (
        <>
          0 / {e.nijiMax}（<b style={{ color }}>0%</b>）<div className="text-[12px] text-slate-500">共テのみで最低点超え</div>
        </>
      );
    if (r.status === "impossible")
      return (
        <>
          <b className="text-red-700">到達不可（100%超）</b>
          <div className="text-[12px] text-slate-500">
            必要 {Math.round(r.points!)} / {e.nijiMax}（{r.pct!.toFixed(1)}%）
          </div>
        </>
      );
    return (
      <>
        {Math.round(r.points!)} / {fmtInt(e.nijiMax)}（<b style={{ color }}>{r.pct!.toFixed(1)}%</b>）
        {r.status === "noKyote" && <div className="text-[12px] text-slate-500">共テは配点外</div>}
      </>
    );
  };

  const th = "border border-slate-200 px-2 py-3 text-center text-[14px] font-bold md:text-[15px]";
  const tdL = "border border-slate-200 bg-slate-50/60 px-3 py-3 text-left text-[13px] font-bold text-slate-700 md:px-4 md:text-[15px]";
  const td = "border border-slate-200 px-2 py-3 text-center align-middle md:px-3";

  return (
    <div className="font-jp text-slate-800">
      {/* 1. ヘッダー */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-slate-900 px-4 py-1.5 text-[13px] font-bold text-white md:text-[14px]">前期日程・入学難易度まとめ</span>
        <span className="text-[12px] font-semibold text-slate-500 md:text-[13px]">{BASE_YEAR_LABEL}</span>
      </div>
      <h1 className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[30px] font-black leading-[1.15] tracking-tight md:text-[48px]">
        <span style={{ color: COLOR_A }}>{nameA}</span>
        <span className="text-[20px] font-bold text-slate-400 md:text-[28px]">vs</span>
        <span style={{ color: COLOR_B }}>{nameB}</span>
      </h1>
      <div className="mt-4 rounded-lg border-l-[5px] px-4 py-3 text-[15px] font-bold leading-relaxed md:px-5 md:text-[18px]" style={{ borderColor: COLOR_A, background: "#EEF2FF" }}>
        結論：{c.lead}
        {c.winnerName && <span style={{ color: c.winner === "A" ? COLOR_A : COLOR_B }}>{c.winnerName}{c.degree}</span>}
        {c.detail}
      </div>
      {anyRef && (
        <div className="mt-2 text-[12px] text-amber-800">
          <RefMark flag="unverified" /> の項目は参考値（要項・最新年度データで要確認）です。
        </div>
      )}
      <hr className="my-6 border-slate-200" />

      {/* 2. KPI */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        <KpiCard e={a} color={COLOR_A} />
        <KpiCard e={b} color={COLOR_B} />
      </div>

      {/* 3. 比較テーブル */}
      <SectionTitle>入試データ・科目の徹底比較</SectionTitle>
      <table className="w-full table-fixed border-collapse text-center">
        <colgroup>
          <col className="w-[24%] md:w-[21%]" />
          <col />
          <col />
        </colgroup>
        <thead>
          <tr>
            <th className={`${th} bg-slate-50 text-slate-700`}>比較項目</th>
            <th className={th} style={headCell(COLOR_A)}>{nameA}</th>
            <th className={th} style={headCell(COLOR_B)}>{nameB}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className={tdL}>募集区分・定員</td>
            {[a, b].map((e) => (
              <td key={e.id} className={td}>
                <Cell main={<b>{e.quotaLabel}{e.quota != null ? `・${e.quota}名` : ""}</b>} sub={e.quotaNote} />
              </td>
            ))}
          </tr>
          <tr>
            <td className={tdL}>共テ内訳</td>
            {[a, b].map((e) => (
              <td key={e.id} className={td}>
                <Cell main={<>{e.kyoteBreakdown || dash}<RefMark flag={e.flags?.allocation} /></>} sub={e.kyoteNote || `合計${e.kyoteMax}点`} />
              </td>
            ))}
          </tr>
          <tr>
            <td className={tdL}>2次科目・配点</td>
            {[a, b].map((e, i) => (
              <td key={e.id} className={td}>
                <Cell main={<span style={{ color: i ? COLOR_B : COLOR_A }} className="font-semibold">{e.nijiBreakdown || dash}</span>} sub={e.nijiNote} />
              </td>
            ))}
          </tr>
          {years.map((y) => (
            <tr key={y}>
              <td className={tdL}>
                {y} 合格最低点
              </td>
              {[a, b].map((e) => (
                <td key={e.id} className={td}>
                  <ResultCell e={e} year={y} />
                  {e.results?.some((r) => r.year === y && r.min != null) && <RefMark flag={e.flags?.results} />}
                </td>
              ))}
            </tr>
          ))}
          {years.length === 0 && (
            <tr>
              <td className={tdL}>合格最低点</td>
              <td className={td} colSpan={2}>
                <span className="text-slate-400">両大学とも最低点データなし</span>
              </td>
            </tr>
          )}
          <tr>
            <td className={tdL}>共テ5%失点時</td>
            {[{ e: a, l: lossA, c: COLOR_A }, { e: b, l: lossB, c: COLOR_B }].map(({ e, l, c: col }) => (
              <td key={e.id} className={td}>
                {e.kyoteMax === 0 ? (
                  <Cell main="影響なし" sub="共テは配点外" />
                ) : (
                  <Cell
                    main={
                      <>
                        2次で{" "}
                        <b style={{ color: col }}>
                          +{fmtLoss(l.points)}点（+{l.pct?.toFixed(1)}%）
                        </b>{" "}
                        上乗せ
                      </>
                    }
                    sub={lossComment(l.pct)}
                  />
                )}
              </td>
            ))}
          </tr>
        </tbody>
      </table>

      {/* 4. 必要割合 */}
      <SectionTitle>共通テスト得点別・2次試験の必要割合（{reqYearLabel}最低点基準）</SectionTitle>
      <table className="w-full table-fixed border-collapse text-center">
        <colgroup>
          <col className="w-[24%] md:w-[21%]" />
          <col />
          <col />
        </colgroup>
        <thead>
          <tr>
            <th className={`${th} bg-slate-50 text-slate-700`}>共テ得点率</th>
            {[
              { e: a, l: la, c: COLOR_A },
              { e: b, l: lb, c: COLOR_B },
            ].map(({ e, l, c: col }) => (
              <th key={e.id} className={th} style={headCell(col)}>
                {e.univShort}
                {e.faculty.replace(/学部$/, "").replace(/\s+/g, "")}
                （最低{l?.min != null ? `${fmtPts(l.min)}点` : "点なし"}）
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((rate) => {
            const hl = rate === target;
            return (
              <tr key={rate} style={hl ? { background: "#F8FAFC" } : undefined}>
                <td className={tdL}>
                  {rate}%{hl && <span className="ml-1.5 rounded bg-slate-800 px-1.5 py-[1px] text-[10px] text-white">目標</span>}
                </td>
                <td className={`${td} text-[14px] md:text-[15px]`}>{reqCell(a, rate, COLOR_A)}</td>
                <td className={`${td} text-[14px] md:text-[15px]`}>{reqCell(b, rate, COLOR_B)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className="mt-3 rounded-lg border px-4 py-2.5 text-[13px] font-bold leading-relaxed md:text-[14px]" style={{ background: "#FFFBEB", borderColor: "#FDE68A", color: "#92400E" }}>
        ※{cautions.join("。")}。
      </div>

      {/* 5. タイプ別 */}
      <SectionTitle>タイプ別・どっちが向いている？</SectionTitle>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        {[
          { e: a, bg: "#F0F4FF", bd: "#C7D2FE", c: COLOR_A, n: nameA },
          { e: b, bg: "#ECFEFF", bd: "#A5F3FC", c: COLOR_B, n: nameB },
        ].map(({ e, bg, bd, c: col, n }) => (
          <div key={e.id} className="rounded-2xl border-2 p-4 md:p-5" style={{ background: bg, borderColor: bd }}>
            <div className="mb-2 text-[17px] font-bold md:text-[19px]" style={{ color: col }}>
              {n}が向く人
            </div>
            <ul className="space-y-1.5">
              {(e.suitedFor?.length ? e.suitedFor : ["（データ未登録）"]).map((s, i) => (
                <li key={i} className="flex gap-2 text-[14px] leading-snug text-slate-800 md:text-[15px]">
                  <span className="mt-[5px] inline-block h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: col }} />
                  <span>
                    <Rich text={s} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* 6. フッター */}
      <hr className="mb-3 mt-7 border-slate-200" />
      <div className="space-y-1 text-[12px] leading-relaxed text-slate-500">
        {[a, b].map((e) =>
          e.footnotes?.length ? (
            <div key={e.id}>
              ※<b className="font-semibold">{e.univShort} {e.faculty}</b>：{e.footnotes.join(" ／ ")}
            </div>
          ) : null
        )}
        <div className="font-semibold text-slate-600">※数値は目安です。出願時は必ず各大学の最新募集要項を確認してください。</div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>データ種別：</span>
          <span><b className="text-slate-700">公式確定値</b>＝募集要項・大学公表</span>
          <span><b className="text-slate-700">予備校公表目安</b>＝河合塾等のボーダー</span>
          <span><RefMark flag="unverified" className="ml-0" />＝要項・最新年度データで要確認</span>
        </div>
        <SourceLine a={a} b={b} />
      </div>
    </div>
  );
}

function SourceLine({ a, b }: { a: Entry; b: Entry }) {
  const urls = [...new Set([...(a.sources || []), ...(b.sources || [])])];
  const labels = [...new Set(urls.map(hostLabel))];
  if (!labels.length) return <div className="text-right">出典：未登録（参考値）</div>;
  return (
    <div className="text-right">
      出典：
      {labels.map((l, i) => {
        const u = urls.find((x) => hostLabel(x) === l)!;
        return (
          <React.Fragment key={l}>
            {i ? " / " : ""}
            <a href={u} target="_blank" rel="noreferrer" className="hover:underline">
              {l}
            </a>
          </React.Fragment>
        );
      })}
    </div>
  );
}

/* ========================================================================== */
/*  コントロール・編集パネル                                                    */
/* ========================================================================== */

const LS_DATA = "univCompare.data.v1";
const LS_SEL = "univCompare.sel.v1";
const PRESETS = [70, 75, 80, 85, 90];

function lsGet(k: string) {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
}
function lsSet(k: string, v: string | null) {
  try {
    if (v == null) localStorage.removeItem(k);
    else localStorage.setItem(k, v);
  } catch {
    /* 保存できない環境では何もしない */
  }
}

const KYUTEI = ["東京大学", "京都大学", "大阪大学", "名古屋大学", "東北大学", "九州大学", "北海道大学"];
const CAT_ORDER = ["文系", "理系", "情報", "医", "歯", "薬", "看護・保健"];

function fmtStat(e: Entry) {
  const h = e.hensachi != null ? e.hensachi.toFixed(1) : "—";
  const k = e.kyoteRate != null ? `${e.kyoteRate}%` : "—";
  return { h, k };
}

function Picker({ side, data, value, other, onChange, color }: { side: "A" | "B"; data: Entry[]; value: string; other: string; onChange: (id: string) => void; color: string }) {
  const [open, setOpen] = useState(false);
  const cur = data.find((e) => e.id === value) ?? data[0];
  const st = cur ? fmtStat(cur) : { h: "—", k: "—" };
  return (
    <div className="min-w-0 flex-1">
      <button
        id={`pick-${side}`}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label={`比較${side}を選ぶ（いま：${cur?.univ} ${cur?.faculty}）`}
        className="group flex w-full min-w-0 items-stretch overflow-hidden rounded-xl border-2 bg-white text-left transition hover:shadow-md focus:outline-none focus-visible:ring-4"
        style={{ borderColor: color, ["--tw-ring-color" as any]: color + "40" }}
      >
        <span className="flex w-10 shrink-0 items-center justify-center text-[18px] font-black text-white" style={{ background: color }}>
          {side}
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-0.5 px-3 py-2">
          <span className="truncate text-[17px] font-black leading-tight" style={{ color }}>
            {cur?.univ}
          </span>
          <span className="truncate text-[14px] font-semibold leading-tight text-slate-700">{cur?.faculty}</span>
          <span className="text-[12px] text-slate-500">
            偏差値 {st.h}・共テ {st.k}
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-1 px-3 text-[13px] font-bold text-slate-500 group-hover:text-slate-800">
          変更
          <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M5 7l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>
      {open && (
        <PickerSheet
          side={side}
          data={data}
          value={value}
          other={other}
          color={color}
          onClose={() => setOpen(false)}
          onPick={(id) => {
            onChange(id);
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}

function PickerSheet({ side, data, value, other, color, onClose, onPick }: { side: "A" | "B"; data: Entry[]; value: string; other: string; color: string; onClose: () => void; onPick: (id: string) => void }) {
  const cur = data.find((e) => e.id === value) ?? data[0];
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("すべて");
  const [univ, setUniv] = useState<string>(cur?.univ ?? "");
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    try {
      if (window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus();
    } catch {
      /* noop */
    }
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const cats = useMemo(() => {
    const have = new Set(data.map((e) => e.category));
    return ["すべて", ...CAT_ORDER.filter((c) => have.has(c)), ...[...have].filter((c) => !CAT_ORDER.includes(c))];
  }, [data]);
  const byCat = (e: Entry) => cat === "すべて" || e.category === cat;
  const univs = useMemo(() => [...new Set(data.map((e) => e.univ))], [data]);
  const groups = [
    { name: "旧帝大", list: univs.filter((u) => KYUTEI.includes(u)) },
    { name: "上位国公立", list: univs.filter((u) => !KYUTEI.includes(u)) },
  ];
  const tokens = q.trim().toLowerCase().split(/[\s　]+/).filter(Boolean);
  const searching = tokens.length > 0;
  const hits = searching
    ? data.filter((e) => {
        const hay = `${e.univ} ${e.univShort} ${e.faculty} ${e.category} ${e.isMedical ? "医学科" : ""}`.toLowerCase();
        return byCat(e) && tokens.every((t) => hay.includes(t));
      })
    : data.filter((e) => e.univ === univ && byCat(e));
  const countIn = (u: string) => data.filter((e) => e.univ === u && byCat(e)).length;

  const grouped: [string, Entry[]][] = [];
  for (const e of hits) {
    const g = grouped.find(([u]) => u === e.univ);
    if (g) g[1].push(e);
    else grouped.push([e.univ, [e]]);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 md:items-center md:p-6" onClick={onClose} role="presentation">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`比較${side}の大学・学部を選ぶ`}
        className="flex h-[92dvh] w-full max-w-[760px] flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl md:h-[min(86vh,760px)] md:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 pb-2 pt-3" style={{ borderTop: `5px solid ${color}` }}>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[15px] font-black text-white" style={{ background: color }}>
            {side}
          </span>
          <b className="flex-1 text-[17px]" style={{ color }}>
            比較{side}の大学・学部を選ぶ
          </b>
          <button type="button" onClick={onClose} className="h-11 w-11 shrink-0 rounded-full text-[22px] text-slate-500 hover:bg-slate-100" aria-label="閉じる">
            ×
          </button>
        </div>
        <div className="px-4 pb-2">
          <div className="relative">
            <svg className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
              <circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M14 14l4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input
              ref={inputRef}
              id={`pick-search-${side}`}
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="大学名・学部名で検索（例：京大 情報、医学科）"
              className="h-12 w-full rounded-xl border-2 border-slate-200 bg-slate-50 pl-10 pr-3 text-[16px] focus:bg-white focus:outline-none"
              style={{ ["--tw-ring-color" as any]: color }}
              onFocus={(e) => (e.currentTarget.style.borderColor = color)}
              onBlur={(e) => (e.currentTarget.style.borderColor = "")}
            />
          </div>
          <div className="-mx-4 mt-2 flex gap-1.5 overflow-x-auto px-4 pb-1" role="tablist" aria-label="系統で絞り込む">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className="h-9 shrink-0 rounded-full border px-3.5 text-[14px] font-bold transition"
                style={cat === c ? { background: color, borderColor: color, color: "#fff" } : { borderColor: "#CBD5E1", color: "#475569", background: "#fff" }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div ref={listRef} className="min-h-0 flex-1 overflow-y-auto border-t border-slate-100">
          {!searching && (
            <div className="space-y-3 px-4 py-3">
              {groups.map((g) =>
                g.list.length ? (
                  <div key={g.name}>
                    <div className="mb-1.5 text-[12px] font-bold text-slate-500">{g.name}</div>
                    <div className="flex flex-wrap gap-1.5">
                      {g.list.map((u) => {
                        const n = countIn(u);
                        const on = u === univ;
                        const short = data.find((e) => e.univ === u)?.univShort ?? u;
                        return (
                          <button
                            key={u}
                            type="button"
                            disabled={n === 0}
                            onClick={() => {
                              setUniv(u);
                              listRef.current?.querySelector("#pick-facs")?.scrollIntoView({ block: "nearest" });
                            }}
                            className="h-10 rounded-lg border px-3 text-[14px] font-bold transition disabled:opacity-35"
                            style={on ? { background: color, borderColor: color, color: "#fff" } : { borderColor: "#E2E8F0", background: "#F8FAFC", color: "#1E293B" }}
                            aria-pressed={on}
                            title={u}
                          >
                            {short}
                            <span className="ml-1 text-[11px] font-semibold opacity-70">{n}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null,
              )}
            </div>
          )}
          <div id="pick-facs" className="pb-4">
            {hits.length === 0 && <p className="px-4 py-8 text-center text-[14px] text-slate-500">該当する学部がありません。検索語や系統を変えてみてください。</p>}
            {(searching ? grouped : [[univ, hits] as [string, Entry[]]]).map(([u, list]) =>
              list.length ? (
                <div key={u}>
                  <div className="sticky top-0 z-10 border-y border-slate-100 bg-slate-50/95 px-4 py-1.5 text-[13px] font-black text-slate-700 backdrop-blur">
                    {u}
                    <span className="ml-2 text-[11px] font-semibold text-slate-400">{KYUTEI.includes(u) ? "旧帝大" : "上位国公立"}</span>
                  </div>
                  <ul>
                    {list.map((e) => {
                      const on = e.id === value;
                      const isOther = e.id === other;
                      const stt = fmtStat(e);
                      return (
                        <li key={e.id}>
                          <button
                            type="button"
                            onClick={() => onPick(e.id)}
                            className="flex w-full items-center gap-3 border-b border-slate-100 px-4 py-2.5 text-left transition hover:bg-slate-50 focus:bg-slate-50 focus:outline-none"
                            style={on ? { background: color + "12", boxShadow: `inset 4px 0 0 ${color}` } : undefined}
                            aria-current={on ? "true" : undefined}
                          >
                            <span className="min-w-0 flex-1">
                              <span className="block text-[15px] font-bold leading-snug text-slate-900">{e.faculty}</span>
                              <span className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[12px] text-slate-500">
                                <span className="rounded bg-slate-100 px-1.5 py-0.5 font-semibold text-slate-600">{e.category}</span>
                                {e.quota != null && <span>定員{e.quota}名</span>}
                                {isOther && (
                                  <span className="rounded px-1.5 py-0.5 font-bold text-white" style={{ background: side === "A" ? COLOR_B : COLOR_A }}>
                                    比較{side === "A" ? "B" : "A"}で選択中
                                  </span>
                                )}
                              </span>
                            </span>
                            <span className="shrink-0 text-right leading-tight">
                              <span className="block text-[16px] font-black tabular-nums" style={{ color }}>
                                {stt.h}
                              </span>
                              <span className="block text-[11px] text-slate-500">共テ {stt.k}</span>
                            </span>
                            <span className="w-5 shrink-0 text-[18px] font-black" style={{ color }} aria-hidden="true">
                              {on ? "✓" : ""}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : null,
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function NumField({ label, value, onChange, step = 0.1 }: { label: string; value: number | null; onChange: (v: number | null) => void; step?: number }) {
  return (
    <label className="flex flex-col gap-1 text-[12px] font-semibold text-slate-600">
      {label}
      <input
        type="number"
        step={step}
        className="h-10 rounded-md border border-slate-300 px-2 text-[16px] text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-400"
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))}
      />
    </label>
  );
}
function TextField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="flex flex-col gap-1 text-[12px] font-semibold text-slate-600">
      {label}
      <input className="h-10 rounded-md border border-slate-300 px-2 text-[16px] text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-400" value={value ?? ""} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}
function FlagField({ label, value, onChange }: { label: string; value: Flag; onChange: (v: Flag) => void }) {
  return (
    <label className="flex flex-col gap-1 text-[12px] font-semibold text-slate-600">
      {label}
      <select className="h-10 rounded-md border border-slate-300 bg-white px-2 text-[16px] text-slate-900" value={value} onChange={(e) => onChange(e.target.value as Flag)}>
        {(Object.keys(FLAG_LABEL) as Flag[]).map((f) => (
          <option key={f} value={f}>
            {FLAG_LABEL[f]}
          </option>
        ))}
      </select>
    </label>
  );
}

function EditPanel({ data, setData, a, b, edited, onReset }: { data: Entry[]; setData: (d: Entry[]) => void; a: Entry; b: Entry; edited: boolean; onReset: () => void }) {
  const [side, setSide] = useState<"A" | "B">("A");
  const e = side === "A" ? a : b;
  const [json, setJson] = useState("");
  const [msg, setMsg] = useState("");
  useEffect(() => setJson(JSON.stringify(data, null, 2)), [data]);
  const patch = (p: Partial<Entry>) => {
    setData(
      data.map((x) => {
        if (x.id !== e.id) return x;
        const n = { ...x, ...p };
        n.totalMax = (n.kyoteMax || 0) + (n.nijiMax || 0);
        return n;
      })
    );
  };
  const res = [...(e.results || [])].sort((x, y) => y.year - x.year);
  while (res.length < 2) res.push({ year: (res[res.length - 1]?.year ?? 2027) - 1, min: null, avg: null });
  const setRes = (i: number, p: Partial<ExamResult>) => {
    const r = res.map((x, j) => (j === i ? { ...x, ...p } : x));
    patch({ results: r.filter((x) => x.min != null || x.avg != null) });
  };
  return (
    <div className="mx-auto mb-4 max-w-[1080px] rounded-xl border border-slate-300 bg-white p-4 text-slate-800 shadow-sm">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <b className="text-[15px]">データ編集</b>
        {edited && <span className="rounded bg-amber-100 px-2 py-0.5 text-[12px] font-bold text-amber-800">編集済み</span>}
        <div className="ml-auto flex gap-1">
          {(["A", "B"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setSide(s)}
              className="h-10 rounded-md px-3 text-[14px] font-bold"
              style={side === s ? { background: s === "A" ? COLOR_A : COLOR_B, color: "#fff" } : { background: "#F1F5F9", color: "#334155" }}
            >
              {s}：{(s === "A" ? a : b).univShort} {(s === "A" ? a : b).faculty}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <NumField label="偏差値" value={e.hensachi} onChange={(v) => patch({ hensachi: v })} step={0.5} />
        <NumField label="共テボーダー(%)" value={e.kyoteRate} onChange={(v) => patch({ kyoteRate: v })} step={1} />
        <NumField label="志願倍率" value={e.bairitsu} onChange={(v) => patch({ bairitsu: v })} />
        <NumField label="定員" value={e.quota} onChange={(v) => patch({ quota: v })} step={1} />
        <NumField label="共テ満点" value={e.kyoteMax} onChange={(v) => patch({ kyoteMax: v ?? 0 })} step={1} />
        <NumField label="2次満点" value={e.nijiMax} onChange={(v) => patch({ nijiMax: v ?? 0 })} step={1} />
        {res.slice(0, 2).map((r, i) => (
          <React.Fragment key={i}>
            <NumField label={`結果${i + 1} 年度`} value={r.year} onChange={(v) => setRes(i, { year: v ?? r.year })} step={1} />
            <NumField label={`${r.year} 最低点`} value={r.min} onChange={(v) => setRes(i, { min: v })} step={0.01} />
            <NumField label={`${r.year} 平均点`} value={r.avg} onChange={(v) => setRes(i, { avg: v })} step={0.01} />
          </React.Fragment>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <TextField label="募集区分" value={e.quotaLabel} onChange={(v) => patch({ quotaLabel: v })} />
        <TextField label="共テ内訳" value={e.kyoteBreakdown} onChange={(v) => patch({ kyoteBreakdown: v })} />
        <TextField label="2次科目・配点" value={e.nijiBreakdown} onChange={(v) => patch({ nijiBreakdown: v })} />
        <TextField label="2次の特記事項" value={e.nijiNote ?? ""} onChange={(v) => patch({ nijiNote: v })} />
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <FlagField label="種別：偏差値・共テ・倍率" value={e.flags.difficulty} onChange={(v) => patch({ flags: { ...e.flags, difficulty: v } })} />
        <FlagField label="種別：配点" value={e.flags.allocation} onChange={(v) => patch({ flags: { ...e.flags, allocation: v } })} />
        <FlagField label="種別：最低点・平均点" value={e.flags.results} onChange={(v) => patch({ flags: { ...e.flags, results: v } })} />
      </div>
      <details className="mt-4">
        <summary className="cursor-pointer text-[14px] font-bold text-slate-700">全データをJSONで編集</summary>
        <textarea
          id="json-editor"
          className="mt-2 h-64 w-full rounded-md border border-slate-300 p-2 font-mono text-[12px]"
          value={json}
          onChange={(ev) => setJson(ev.target.value)}
          spellCheck={false}
        />
        <div className="mt-2 flex flex-wrap gap-2">
          <button
            className="h-10 rounded-md bg-slate-800 px-3 text-[14px] font-bold text-white"
            onClick={() => {
              try {
                const v = JSON.parse(json);
                if (!Array.isArray(v) || !v.every((x) => x && x.id && x.univ)) throw new Error("配列でない／id・univ がない項目があります");
                setData(v.map((x: Entry) => ({ ...x, totalMax: (x.kyoteMax || 0) + (x.nijiMax || 0) })));
                setMsg("適用しました");
              } catch (err) {
                setMsg("JSONエラー：" + (err as Error).message);
              }
            }}
          >
            JSONを適用
          </button>
          <button
            className="h-10 rounded-md bg-slate-100 px-3 text-[14px] font-bold text-slate-800"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(json);
                setMsg("コピーしました");
              } catch {
                setMsg("コピーできませんでした。テキストを選択してコピーしてください");
              }
            }}
          >
            JSONをコピー
          </button>
          <span className="self-center text-[13px] text-slate-600">{msg}</span>
        </div>
      </details>
      <div className="mt-3 flex justify-end">
        <button className="h-10 rounded-md bg-white px-3 text-[13px] font-bold text-red-700 ring-1 ring-red-200" onClick={onReset}>
          初期データに戻す
        </button>
      </div>
    </div>
  );
}

/* ========================================================================== */
/*  画像保存                                                                   */
/* ========================================================================== */

export async function renderCardPng(node: HTMLElement): Promise<HTMLCanvasElement> {
  try {
    await (document as any).fonts?.ready;
  } catch {
    /* noop */
  }
  return html2canvas(node, {
    scale: 2,
    backgroundColor: "#F1F5F9",
    windowWidth: 1280, // md: 以上のレイアウトで描画
    width: node.offsetWidth,
    useCORS: true,
    logging: false,
  });
}

/* ========================================================================== */
/*  アプリ本体                                                                 */
/* ========================================================================== */

export default function UnivCompare({ initial }: { initial?: { a?: string; b?: string; target?: number } }) {
  const [data, setDataRaw] = useState<Entry[]>(() => {
    const s = lsGet(LS_DATA);
    if (s) {
      try {
        const v = JSON.parse(s);
        const saved: Entry[] | null = Array.isArray(v) ? v : Array.isArray(v?.d) ? v.d : null;
        if (saved && saved.length) {
          if (!Array.isArray(v) && v.n === UNIVERSITY_DATA.length) return saved;
          // 収録データが増えたら、編集済みの行は残して新しい行を足す
          const have = new Set(saved.map((e) => e.id));
          return [...saved, ...UNIVERSITY_DATA.filter((e) => !have.has(e.id))];
        }
      } catch {
        /* noop */
      }
    }
    return UNIVERSITY_DATA;
  });
  const edited = data !== UNIVERSITY_DATA && JSON.stringify(data) !== JSON.stringify(UNIVERSITY_DATA);
  const setData = (d: Entry[]) => {
    setDataRaw(d);
    lsSet(LS_DATA, JSON.stringify({ n: UNIVERSITY_DATA.length, d }));
  };
  const saved = useMemo(() => {
    try {
      return JSON.parse(lsGet(LS_SEL) || "{}");
    } catch {
      return {};
    }
  }, []);
  const find = (id: string | undefined, fallback: string) => (data.some((e) => e.id === id) ? id! : data.some((e) => e.id === fallback) ? fallback : data[0].id);
  const [aId, setA] = useState(() => find(initial?.a ?? saved.a, "kyoto-pharm"));
  const [bId, setB] = useState(() => find(initial?.b ?? saved.b, "osaka-pharm"));
  const [target, setTarget] = useState<number>(initial?.target ?? saved.target ?? 80);
  const [showEdit, setShowEdit] = useState(false);
  const [png, setPng] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const exportRef = useRef<HTMLDivElement>(null);

  const a = data.find((e) => e.id === aId) ?? data[0];
  const b = data.find((e) => e.id === bId) ?? data[Math.min(1, data.length - 1)];

  useEffect(() => {
    lsSet(LS_SEL, JSON.stringify({ a: aId, b: bId, target }));
    (window as any).claude?.hot?.snapshot?.(() => ({ a: aId, b: bId, target }));
  }, [aId, bId, target]);

  const [pngName, setPngName] = useState("compare.png");
  const [saveMsg, setSaveMsg] = useState("");
  const dlRef = useRef<any>(undefined);
  useEffect(() => {
    // claude.ai のアーティファクト上では downloads 機能で保存（なければ通常のダウンロード）
    const c = (window as any).claude;
    if (!c?.use) { dlRef.current = null; return; }
    Promise.resolve(c.use("downloads")).then((d: any) => { dlRef.current = d ?? null; }).catch(() => { dlRef.current = null; });
  }, []);
  const offerSave = async (url: string, name: string) => {
    const dl = dlRef.current;
    if (dl) {
      try {
        const blob = await (await fetch(url)).blob();
        await dl.save({ filename: name, data: blob });
        setSaveMsg("保存しました。");
      } catch (e: any) {
        setSaveMsg(e?.code === "declined" ? "保存をキャンセルしました。" : "この画面では保存できません。下の画像を長押し／右クリックで保存してください。");
      }
      return;
    }
    try {
      const link = document.createElement("a");
      link.href = url;
      link.download = name;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      /* サンドボックスではダウンロード不可 */
    }
  };

  const savePng = async () => {
    if (!exportRef.current) return;
    setBusy(true);
    try {
      const canvas = await renderCardPng(exportRef.current);
      const url = canvas.toDataURL("image/png");
      const name = `${a.univShort}${a.faculty}_vs_${b.univShort}${b.faculty}.png`.replace(/\s+/g, "");
      setPngName(name);
      setSaveMsg("");
      await offerSave(url, name);
      setPng(url);
      (window as any).__lastPngSize = { w: canvas.width, h: canvas.height };
    } finally {
      setBusy(false);
    }
  };

  const btn = "h-11 rounded-lg px-4 text-[14px] font-bold transition focus:outline-none focus:ring-2 focus:ring-slate-400";

  return (
    <div className="min-h-screen bg-[#F1F5F9] px-3 pb-12 pt-3 font-jp md:px-6">
      {/* コントロールバー（画像には含まれない） */}
      <div className="mx-auto mb-4 max-w-[1080px] rounded-xl border border-slate-200 bg-white p-3 shadow-sm md:p-4" data-html2canvas-ignore>
        <div className="flex flex-col gap-2 md:flex-row md:items-center">
          <Picker side="A" data={data} value={a.id} other={b.id} onChange={setA} color={COLOR_A} />
          <button
            className={`${btn} shrink-0 self-center bg-slate-100 text-slate-700`}
            onClick={() => {
              setA(b.id);
              setB(a.id);
            }}
            aria-label="AとBを入れ替え"
          >
            入れ替え（A⇄B）
          </button>
          <Picker side="B" data={data} value={b.id} other={a.id} onChange={setB} color={COLOR_B} />
        </div>
        <div className="mt-3 flex flex-col gap-3 border-t border-slate-100 pt-3 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[13px] font-bold text-slate-600">共テ目標%</span>
            {PRESETS.map((p) => (
              <button
                key={p}
                onClick={() => setTarget(p)}
                className="h-10 min-w-[48px] rounded-md px-2 text-[14px] font-bold"
                style={target === p ? { background: "#0F172A", color: "#fff" } : { background: "#F1F5F9", color: "#334155" }}
              >
                {p}%
              </button>
            ))}
            <input
              id="target-slider"
              type="range"
              min={50}
              max={98}
              step={1}
              value={target}
              onChange={(e) => setTarget(Number(e.target.value))}
              className="h-10 w-32 accent-slate-800"
              aria-label="共テ目標得点率"
            />
            <b className="w-11 text-[15px] text-slate-800">{target}%</b>
          </div>
          <div className="flex gap-2 md:ml-auto">
            <button className={`${btn} bg-slate-100 text-slate-700`} onClick={() => setShowEdit((v) => !v)}>
              データ編集{edited ? "・済" : ""}
            </button>
            <button className={`${btn} text-white`} style={{ background: COLOR_A }} onClick={savePng} disabled={busy}>
              {busy ? "作成中…" : "比較カードを画像保存（PNG）"}
            </button>
          </div>
        </div>
      </div>

      {showEdit && (
        <div data-html2canvas-ignore>
          <EditPanel
            data={data}
            setData={setData}
            a={a}
            b={b}
            edited={edited}
            onReset={() => {
              setDataRaw(UNIVERSITY_DATA);
              lsSet(LS_DATA, null);
            }}
          />
        </div>
      )}

      {/* 比較カード（画面表示用・レスポンシブ） */}
      <div className="mx-auto max-w-[1080px] rounded-[22px] border border-slate-200 bg-white p-4 shadow-[0_4px_20px_rgba(15,23,42,0.06)] sm:p-6 md:p-10" id="compare-card">
        <CompareCard a={a} b={b} target={target} />
      </div>

      {/* 画像保存用（1080px固定・画面外） */}
      <div aria-hidden style={{ position: "fixed", left: -20000, top: 0, width: 1080, pointerEvents: "none" }}>
        <div ref={exportRef} id="export-card" className="w-[1080px] rounded-[22px] border border-slate-200 bg-white p-10">
          <CompareCard a={a} b={b} target={target} />
        </div>
      </div>

      {png && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4" onClick={() => setPng(null)}>
          <div className="flex max-h-full w-full max-w-[720px] flex-col rounded-xl bg-white p-4" onClick={(e) => e.stopPropagation()}>
            <div className="mb-2 flex items-center justify-between gap-2">
              <b className="text-[15px]">画像ができました（横1080px×2倍）</b>
              <button className="h-10 rounded-md bg-slate-100 px-3 text-[14px] font-bold" onClick={() => setPng(null)}>
                閉じる
              </button>
            </div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <button className="h-10 rounded-md bg-[#1E3A8A] px-3 text-[14px] font-bold text-white" onClick={() => offerSave(png, pngName)}>
                PNGを保存
              </button>
              <span className="text-[13px] text-slate-600">{saveMsg || "保存できない場合は、画像を長押し／右クリックで保存してください。"}</span>
            </div>
            <div className="min-h-0 overflow-auto rounded border border-slate-200">
              <img src={png} alt="比較カードの画像" className="w-full" id="png-preview" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
