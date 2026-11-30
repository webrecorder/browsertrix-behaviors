import { type BehaviorManager } from "../src";

interface BehaviorGlobals {
  __bx_addLink?: (url: string, alwaysObeyScope: boolean) => Promise<void>;
  __bx_addLinkBatch?: (urls: string, alwaysObeyScope: boolean) => Promise<void>;
  __bx_request_ytdlp?: (
    url: string,
    destinationUrl: string,
    metadata: string,
    ytdlpOptions: string,
  ) => Promise<void>;
  __bx_fetch?: (url: string) => Promise<boolean>;
  __bx_addSet?: (url: string) => Promise<boolean>;
  __bx_netIdle?: (params: {
    idleTime: number;
    concurrency: number;
  }) => Promise<void>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  __bx_initFlow?: (params: any) => Promise<number>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  __bx_nextFlowStep?: (id: number) => Promise<any>;
  __bx_contentCheckFailed?: (reason: string) => void;
  __bx_open?: (params: { url: string | URL }) => Promise<void>;
  __bx_openResolve?: (window: WindowProxy | null) => void;
  __bx_behaviors?: BehaviorManager;
}

interface AutoplayProperties {
  __bx_autoplay_found?: boolean;
}

declare global {
  interface WorkerGlobalScope extends BehaviorGlobals {
    scrollHeight?: number;
    getEventListeners?: <Obj>(
      obj: Obj,
    ) => Record<
      Obj extends Window ? keyof WindowEventMap : string,
      EventListenerOrEventListenerObject[]
    >;
    [key: string]: any;
  }
  interface Window extends BehaviorGlobals {
    __WB_replay_top?: Window;

    /**
     * Chrome DevTools's `getEventListeners` API
     * @see https://developer.chrome.com/docs/devtools/console/utilities/#getEventListeners-function
     */
    getEventListeners?: <Obj>(
      obj: Obj,
    ) => Record<
      Obj extends Window ? keyof WindowEventMap : string,
      EventListenerOrEventListenerObject[]
    >;
    [key: string]: any;
  }

  interface HTMLVideoElement extends AutoplayProperties {}
  interface HTMLAudioElement extends AutoplayProperties {}
  interface HTMLPictureElement extends AutoplayProperties {}
}
