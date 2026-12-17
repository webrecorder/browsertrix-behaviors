import { type AbstractBehavior, type Context } from "../lib/behavior";

type CnnState = Record<string, never>;

export class CnnBehavior implements AbstractBehavior<CnnState> {
  static id = "CNN" as const;

  static init() {
    return {
      state: {},
    };
  }

  static isMatch() {
    return /https:\/\/(www\.)?cnn\.com\/.+\/video\/.*\/?/.test(
      window.location.href,
    );
  }

  // Returns the video ID, if located in the page HTML, or a suitable
  // unique replacement based on the page URL.
  videoId(playerDiv: HTMLElement): string {
    const attribute = playerDiv.attributes.getNamedItem("data-video-id");
    if (attribute) {
      return attribute.value;
    } else {
      return window.location.pathname.replace(/^\//, "").replace("/", "-");
    }
  }

  async *run(ctx: Context<CnnState>) {
    const { getState, requestExternalMediaDownload, waitUntilNode } = ctx.Lib;

    yield getState(ctx, "Waiting for video player to load", "videos");
    const player = (await waitUntilNode(
      "//div[contains(@class, 'video-resource')]",
      document,
      null,
      20000,
    )) as HTMLElement | null;
    if (player) {
      const videoId = this.videoId(player);
      const replacementUrl = `https://fuzzy.replayweb.page/${videoId}`;

      await requestExternalMediaDownload(
        window.location.href,
        [
          {
            request: { mediaType: "genericSingle", url: replacementUrl },
            options: {},
          },
        ],
        [
          {
            mediaType: "replaceElement",
            selector: ".video-resource__image",
            replaceWith: "video",
            url: replacementUrl,
          },
        ],
      );
    }
  }
}
