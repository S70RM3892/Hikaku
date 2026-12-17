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
        if (Array.isArray(v) && v.length) return v;
      } catch {
        /* noop */
      }
    }
    return UNIVERSITY_DATA;
  });
  const edited = data !== UNIVERSITY_DATA && JSON.stringify(data) !== JSON.stringify(UNIVERSITY_DATA);
  const setData = (d: Entry[]) => {
    setDataRaw(d);
    lsSet(LS_DATA, JSON.stringify(d));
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
