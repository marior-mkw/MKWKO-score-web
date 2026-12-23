window.MK_SCORE_CONFIG = {
  // Only the public Realtime Database URL belongs here.
  // Never add a Firebase service-account JSON, private key, or Discord token.
  // D1/Cloudflare is authoritative after cutover; never mix active databases.
  apiBaseURL: "https://mkwko-score-api.mario9407.workers.dev",
  databaseURL: "",

  // Normally left empty. /mk overlay generates URLs with guild and channel parameters.
  // defaultBoardId is retained only for backward-compatible legacy links.
  defaultGuildId: "",
  defaultBoardId: "",

  // OBS and the public page check for changes automatically.
  // 20 seconds = 4,320 Worker requests/day per continuously open view.
  pollIntervalMs: 20000,

  // Production must fail closed when Firebase is not configured.
  // Set true only for an intentional local visual demonstration.
  demoMode: false
};
