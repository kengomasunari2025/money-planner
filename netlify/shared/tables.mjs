// マネープランナー（money-planner）のテーブル定義【第3版】（詳細設計書 第3版 4章・supabase/schema.sql と同じ内容）
// API（入力チェック・テーブル名の確認）と画面（変換・差分）の両方が読み込む。
export const APP_ID = 'money-planner';

export const TABLES = [
  {
    "table": "money_planner_assets",
    "label": "資産・負債",
    "key": "assets",
    "kind": "list",
    "pk": [
      "id"
    ],
    "order": "sort_order",
    "columns": [
      {
        "name": "id",
        "field": "id",
        "type": "text",
        "nullable": false,
        "minLen": 1,
        "maxLen": 64
      },
      {
        "name": "sort_order",
        "field": null,
        "type": "integer",
        "nullable": false,
        "default": 0,
        "min": 0
      },
      {
        "name": "name",
        "field": "name",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "kind",
        "field": "kind",
        "type": "text",
        "nullable": false,
        "enum": [
          "現金・預金",
          "投資",
          "不動産",
          "その他資産",
          "ローン・負債"
        ]
      },
      {
        "name": "amount",
        "field": "amount",
        "type": "bigint",
        "nullable": false,
        "default": 0
      },
      {
        "name": "memo",
        "field": "memo",
        "type": "text",
        "nullable": false,
        "default": ""
      }
    ]
  },
  {
    "table": "money_planner_snapshots",
    "label": "月別の純資産記録",
    "key": "snapshots",
    "kind": "natural",
    "pk": [
      "month"
    ],
    "order": "sort_order",
    "columns": [
      {
        "name": "sort_order",
        "field": null,
        "type": "integer",
        "nullable": false,
        "default": 0,
        "min": 0
      },
      {
        "name": "month",
        "field": "month",
        "type": "text",
        "nullable": false
      },
      {
        "name": "assets",
        "field": "assets",
        "type": "bigint",
        "nullable": false,
        "default": 0
      },
      {
        "name": "debts",
        "field": "debts",
        "type": "bigint",
        "nullable": false,
        "default": 0
      }
    ]
  },
  {
    "table": "money_planner_split_members",
    "label": "立替精算のメンバー",
    "key": "split-members",
    "kind": "seq",
    "pk": [
      "sort_order"
    ],
    "order": "sort_order",
    "columns": [
      {
        "name": "sort_order",
        "field": null,
        "type": "integer",
        "nullable": false,
        "default": 0,
        "min": 0
      },
      {
        "name": "name",
        "field": "*",
        "type": "text",
        "nullable": false,
        "default": ""
      }
    ]
  },
  {
    "table": "money_planner_split_expenses",
    "label": "立替の一覧",
    "key": "split-expenses",
    "kind": "list",
    "pk": [
      "id"
    ],
    "order": "sort_order",
    "columns": [
      {
        "name": "id",
        "field": "id",
        "type": "text",
        "nullable": false,
        "minLen": 1,
        "maxLen": 64
      },
      {
        "name": "sort_order",
        "field": null,
        "type": "integer",
        "nullable": false,
        "default": 0,
        "min": 0
      },
      {
        "name": "title",
        "field": "title",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "payer",
        "field": "payer",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "amount",
        "field": "amount",
        "type": "bigint",
        "nullable": false,
        "default": 0
      },
      {
        "name": "members",
        "field": "members",
        "type": "jsonb_array",
        "nullable": false,
        "default": []
      }
    ]
  },
  {
    "table": "money_planner_settings",
    "label": "設定・画面の状態",
    "key": null,
    "keys": [
      "invest",
      "loan",
      "salary",
      "split-tab",
      "split-even"
    ],
    "kind": "settings",
    "pk": [
      "key"
    ],
    "order": "key",
    "columns": [
      {
        "name": "key",
        "field": "key",
        "type": "text",
        "nullable": false,
        "pattern": "^[a-z0-9-]{1,40}$"
      },
      {
        "name": "value",
        "field": "value",
        "type": "jsonb",
        "nullable": false
      }
    ]
  }
];

export const tableByName = (name) => TABLES.find((t) => t.table === name);
