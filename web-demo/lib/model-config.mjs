// The public demo has no paid model option. Keep copied configs explicit.
export const DEMO_MODEL = "s3-pro-free";
export const LEGACY_FREE_MODEL = "s2.1-pro-free";

/**
 * @param {typeof DEMO_MODEL | typeof LEGACY_FREE_MODEL} model
 * @param {string} voiceName
 * @param {string} referenceId
 */
export function buildPluginConfig(model, voiceName, referenceId) {
  if (model !== DEMO_MODEL && model !== LEGACY_FREE_MODEL) {
    throw new Error("Only explicit free model IDs are supported.");
  }
  const references = JSON.stringify({ [voiceName]: referenceId }).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
  return [
    "TTS_IS_ONLINE=true",
    `ONLINE_MODEL=${model}`,
    "ONLINE_API_URL=https://api.fish.audio",
    `ONLINE_REFERENCE_IDS='${references}'`,
    "# ONLINE_AUTHORIZATION=填写你的密钥",
  ].join("\n");
}
