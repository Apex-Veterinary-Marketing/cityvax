// Glyphs of the live site's "Custom Icons" font (the agency IcoMoon font,
// public/fonts/icomoon.ttf) as the Webflow site renders them inside .ci-font
// elements. Codepoints read from cityvax.com.
import type { SocialIconKey } from "../../content.config";

export const SOCIAL_GLYPHS: Partial<Record<SocialIconKey, string>> = {
  google: "\ue90e",
  facebook: "\ue90d",
  instagram: "\ue90f",
};
