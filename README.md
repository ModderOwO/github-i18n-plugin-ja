# GitHub 日本語化ユーザースクリプト

GitHubの画面表示を日本語化するユーザースクリプトです。[Tampermonkey](https://www.tampermonkey.net/) での利用を想定しています。

![screenshot2](./images/screenshot2.png)

> [!NOTE]
> 非公式のスクリプトです。GitHub, Inc. とは関係ありません。

## 主な機能

- メニュー、ボタン、設定画面、イシュー画面などの文言を日本語化
- 日時、期間、言語名、タイムゾーンの都市名を日本語化
- 画面が切り替わったり、内容が追加されたりしても自動で翻訳
- 辞書は [`locales/ja.json`](./locales/ja.json) で管理
- 未翻訳の文言をコピーして、辞書の追加に利用可能

README、コメント、コード、ファイル名などは、翻訳しないようにしています。

## インストール

1. ブラウザに [Tampermonkey](https://www.tampermonkey.net/) を追加します。
2. [`github-ja.user.js` をインストール](https://raw.githubusercontent.com/ModderOwO/github-i18n-plugin-ja/master/github-ja.user.js)を開き、「インストール」を押します。
3. GitHubを再読み込みします。

ChromeやEdgeで動かない場合は、拡張機能の管理画面で「ユーザースクリプトを許可」または「デベロッパーモード」をオンにしてください。

ほかのGitHub日本語化スクリプトを使っている場合は、無効にしてください。

## 対象ページ

- `https://github.com/*`
- `https://gist.github.com/*`

## 翻訳を追加する

1. 英語が残っているページを開きます。
2. Tampermonkeyのアイコンから「未翻訳の単語をコピー」を選びます。
3. `locales/ja.json` の `dict` に、`"英語（小文字）": "日本語"` の形式で追加します。

```json
"new issue": "新しいイシュー",
"settings": "設定"
```

コピーされる一覧は `英語=` の形式なので、JSONの形式に書き直してください。辞書を公開して利用者に反映するときは、`github-ja.user.js` の `@version` も上げてください。数字や名前が入る文言は、スクリプトの `PATTERNS` に正規表現で追加します。

> [!WARNING]
> コピーした一覧には、ユーザー名や非公開の情報が含まれることがあります。IssueやPull requestに貼る前に、内容を確認してください。

## 制限事項

- 辞書にない文言は英語のまま表示されます。
- 分割して表示される文章は、語順が不自然になったり、一部が英語のまま残ったりすることがあります。
- ユーザーが付けた名前などが辞書の単語と一致すると、翻訳される場合があります。
- GitHubの画面構成が変わると、正しく翻訳できなくなる可能性があります。

## 不具合の報告

IssueまたはPull requestでお知らせください。対象ページの種類、英語のままの文言、使用しているブラウザを書いていただけると助かります。

## クレジット

このリポジトリは [k1995/github-i18n-plugin](https://github.com/k1995/github-i18n-plugin) のフォークです。原作者の k1995 さんと、日本語訳を作成した k1995 さん、あるふぁ米さんに感謝します。

`github-ja.user.js` は日本語向けに書き直したものです。元の `userscript.js` と `locales/zh-CN.json` は変更していません。

## ライセンス

MIT License（元のスクリプトの表記に準じます）

---

## 元のREADME（原文のまま）

> 【GitHub中文社区】域名原域名githubs.cn变更为了 [https://gitcn.org](https://gitcn.org)
# github-i18n-plugin
GitHub.com 国际化插件。原链接：https://forum.github-zh.cn/topic/5

## 功能
- 汉化GitHub菜单栏，标题，按钮等公共组件
- 除基础组件汉化外，还支持对“项目描述”进行人机翻译

## 安装

本插件基于[油猴](https://www.baidu.com/s?wd=%E4%BB%80%E4%B9%88%E6%98%AF%E6%B2%B9%E7%8C%B4)开发，所以需要先安装油猴插件，支持的浏览器：Chrome, Microsoft Edge, Safari, Opera Next, 和 Firefox。

油猴安装完毕后，请点击[此链接](https://greasyfork.org/zh-CN/scripts/407485-github-internationalization)进入安装。

### [GitHub日本語](https://greasyfork.org/ja/scripts/407485-github-internationalization)


## 效果截图

![screenshot1](./images/screenshot1.png)

## 贡献
该插件由[GitHub中文社区](https://www.github-zh.com/)提供，目前只翻译了部分常用词条，欢迎补充完善，中文词条在`locales/zh-CN.js`目录中。大家在补充完善的过程，请依据[GitHub 词汇表](https://docs.github.com/en/github/getting-started-with-github/github-glossary)的官方译本对相关术语进行翻译，如有意见和疑问请到[原文](https://forum.github-zh.com/topic/5/)下留言。



## TODO
- 目前只翻译部分内容，需要持续更新词条
- 自动翻译"仓库描述"
