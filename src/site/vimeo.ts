import { type AbstractBehavior, type Context } from "../lib/behavior";

type VimeoState = Record<string, never>;

export class VimeoBehavior implements AbstractBehavior<VimeoState> {
  static id = "Vimeo" as const;

  static init() {
    return {
      state: {},
    };
  }

  static isMatch() {
    return /https:\/\/(www\.)?vimeo\.com\/.*\/?/.test(window.location.href);
  }

  isLoggedIn(ctx: Context<VimeoState>): boolean {
    const { xpathNode } = ctx.Lib;

    return !xpathNode("//a[starts-with(@href, '/join')]");
  }

  async *run(ctx: Context<VimeoState>) {
    const { getState, requestExternalMediaDownload } = ctx.Lib;

    if (this.isLoggedIn(ctx)) {
      yield getState(ctx, "Requesting yt-dlp", "videos");

      const url = `https://vimeo.fuzzy.replayweb.page${window.location.pathname}`;
      await requestExternalMediaDownload(
        window.location.href,
        [{ request: { mediaType: "genericSingle", url }, options: {} }],
        // Rewrites currently left empty since we don't have Vimeo replay working yet
        [],
      );
    } else {
      yield getState(
        ctx,
        "Skipping media download since user not logged in",
        "videos",
      );
    }
  }

  async awaitPageLoad(ctx: Context<VimeoState>) {
    const { assertContentValid, waitUntilNode, waitUnit } = ctx.Lib;

    await waitUntilNode(
      "//div[@id='__next']",
      document,
      null,
      10 * waitUnit * 5,
    );

    assertContentValid(() => this.isLoggedIn(ctx), "not_logged_in");
  }
}
