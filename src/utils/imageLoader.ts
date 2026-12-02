import { SITE_CONFIG, imagens } from "../config";

type ProgressCallback = (loaded: number, total: number) => void;
type ReadyListener = () => void;

const imageCache = new Map<string, HTMLImageElement>();
const readyListeners = new Set<ReadyListener>();
const progressListeners = new Set<ProgressCallback>();

let preloadStarted = false;
let imagesReadyState = false;
let preloadPromise: Promise<void> | null = null;
let currentLoaded = 0;
let currentTotal = 0;

function collectOrderedImageUrls(): {
  criticalUrls: string[];
  secondaryUrls: string[];
} {
  const criticalCandidates = [
    imagens.hero,
    SITE_CONFIG.brand.logoUrl,
    imagens.sobre,
    imagens.sobreDetalhe,
    imagens.profissional,
    imagens.regenerativaDestaque,
    imagens.galeria1,
    imagens.galeria2,
    imagens.galeria3,
    imagens.resultado1,
    imagens.resultado2,
    imagens.resultado3,
    imagens.resultado4,
    ...SITE_CONFIG.services.items.map((item) => item.image),
    ...SITE_CONFIG.results.cases.flatMap((c) => [
      c.combinedImage ?? "",
      c.beforeImage ?? "",
      c.afterImage ?? "",
    ]),
  ];

  const secondaryCandidates = [
    ...Object.values(imagens),
    ...SITE_CONFIG.events.items.flatMap((ev) =>
      (ev.photos ?? []).map((p) => p.src)
    ),
  ];

  const seen = new Set<string>();
  const criticalUrls: string[] = [];
  const secondaryUrls: string[] = [];

  for (const raw of criticalCandidates) {
    const clean = raw?.trim();
    if (clean && !seen.has(clean)) {
      seen.add(clean);
      criticalUrls.push(clean);
    }
  }

  for (const raw of secondaryCandidates) {
    const clean = raw?.trim();
    if (clean && !seen.has(clean)) {
      seen.add(clean);
      secondaryUrls.push(clean);
    }
  }

  return { criticalUrls, secondaryUrls };
}

function loadAndDecodeImage(
  src: string,
  priority: "high" | "auto"
): Promise<void> {
  const existing = imageCache.get(src);
  if (existing && existing.complete && existing.naturalWidth > 0) {
    if (typeof existing.decode === "function") {
      return existing.decode().catch(() => undefined);
    }
    return Promise.resolve();
  }

  return new Promise<void>((resolve) => {
    const img = existing ?? new Image();
    img.decoding = "sync";
    (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority =
      priority;
    img.referrerPolicy = "no-referrer";

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };

    const handleLoad = () => {
      if (typeof img.decode === "function") {
        img.decode().then(finish, finish);
      } else {
        finish();
      }
    };

    img.addEventListener("load", handleLoad, { once: true });
    img.addEventListener("error", finish, { once: true });

    imageCache.set(src, img);

    if (!img.src) {
      img.src = src;
    }

    if (img.complete) {
      if (img.naturalWidth > 0) {
        handleLoad();
      } else {
        finish();
      }
    }
  });
}

function markImagesReady() {
  if (imagesReadyState) return;
  imagesReadyState = true;
  if (typeof window !== "undefined") {
    (
      window as Window & {
        __clinicPreloadedImages?: Map<string, HTMLImageElement>;
      }
    ).__clinicPreloadedImages = imageCache;
  }
  readyListeners.forEach((listener) => listener());
  readyListeners.clear();
  progressListeners.clear();
}

export function areImagesReady(): boolean {
  return imagesReadyState;
}

export function onImagesReady(listener: ReadyListener): () => void {
  if (imagesReadyState) {
    listener();
    return () => {};
  }
  readyListeners.add(listener);
  return () => {
    readyListeners.delete(listener);
  };
}

export function onImageProgress(listener: ProgressCallback): () => void {
  if (currentTotal > 0) {
    listener(currentLoaded, currentTotal);
  }
  if (imagesReadyState) {
    return () => {};
  }
  progressListeners.add(listener);
  return () => {
    progressListeners.delete(listener);
  };
}

export function preloadAllSiteImages(
  onProgress?: ProgressCallback,
  maxWaitMs = 12000
): Promise<void> {
  if (onProgress) {
    progressListeners.add(onProgress);
    if (currentTotal > 0) {
      onProgress(currentLoaded, currentTotal);
    }
  }

  if (imagesReadyState) {
    return Promise.resolve();
  }

  if (preloadPromise && preloadStarted) {
    return preloadPromise;
  }

  preloadStarted = true;
  const { criticalUrls, secondaryUrls } = collectOrderedImageUrls();
  currentTotal = criticalUrls.length + secondaryUrls.length;
  currentLoaded = 0;

  if (currentTotal === 0) {
    markImagesReady();
    return Promise.resolve();
  }

  const notifyProgress = () => {
    currentLoaded = Math.min(currentLoaded + 1, currentTotal);
    progressListeners.forEach((cb) => cb(currentLoaded, currentTotal));
  };

  const runSequence = async () => {
    // 1. Always load and decode the Hero image first so it never competes for bandwidth
    const [heroUrl, ...restCriticalUrls] = criticalUrls;
    if (heroUrl) {
      await loadAndDecodeImage(heroUrl, "high");
      notifyProgress();
    }

    // 2. Load and decode all remaining visible section images with high priority
    if (restCriticalUrls.length > 0) {
      await Promise.all(
        restCriticalUrls.map((url) =>
          loadAndDecodeImage(url, "high").then(notifyProgress)
        )
      );
    }

    // 3. Load and decode all secondary/carousel images before releasing the page
    if (secondaryUrls.length > 0) {
      await Promise.all(
        secondaryUrls.map((url) =>
          loadAndDecodeImage(url, "auto").then(notifyProgress)
        )
      );
    }
  };

  const timeoutPromise = new Promise<void>((resolve) => {
    setTimeout(resolve, maxWaitMs);
  });

  preloadPromise = Promise.race([runSequence(), timeoutPromise]).then(() => {
    markImagesReady();
  });

  return preloadPromise;
}
