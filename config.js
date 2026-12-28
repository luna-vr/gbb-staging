// GiftBotBlocker 設定プレースホルダ
// 公開前にここだけ実値へ差し替える。秘密鍵・シークレットキーはここに書かない
// （Worker側の secret / 環境変数で管理する。README参照）。
window.GBB_CONFIG = {
  // WorkerのURL（例: "https://gbb-api.example.workers.dev"）
  workerUrl: "https://gbb-api.giftbotblocker.workers.dev",
  // Turnstile サイトキー（見えない形 / 見える形）
  turnstileInvisibleSiteKey: "0x4AAAAAAHCP2X3RUTo52pOL",
  turnstileVisibleSiteKey: "0x4AAAAAAHCP4r-gc8L1tzNZ",
  // reCAPTCHA サイトキー（受け取り時の追加チェック用）
  recaptchaSiteKey: "REPLACE_ME_RECAPTCHA_SITEKEY",
  // 受け取り時にreCAPTCHAも出す割合（0〜1）。頻度は未決定のため仮値。
  recaptchaRate: 0,
  // 変換後リンクのベース
  convertedBase: "https://gbb.vpop.site/",
};

window.GBB_CONFIG_READY = ![
  window.GBB_CONFIG.workerUrl,
  window.GBB_CONFIG.turnstileInvisibleSiteKey,
  window.GBB_CONFIG.turnstileVisibleSiteKey,
].some((v) => typeof v === "string" && v.startsWith("REPLACE_ME"));
