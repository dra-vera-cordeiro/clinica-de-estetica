import { useEffect, useRef, useState } from "react";
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from "@vis.gl/react-google-maps";
import { SITE_CONFIG } from "../config";
import { areImagesReady, onImagesReady } from "../utils/imageLoader";

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as
  | string
  | undefined;

function ClinicPinMarker() {
  const { brand, contact } = SITE_CONFIG;
  const belemUnit = contact.units[0];
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={contact.coordinates}
        title={brand.shortName}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin
          background={SITE_CONFIG.colors.brown}
          borderColor={SITE_CONFIG.colors.primary}
          glyphColor={SITE_CONFIG.colors.champagne}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={250}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-0.5 text-[#1F1814]">
            <p className="text-[13px] font-semibold leading-snug">
              {brand.shortName} · {belemUnit.placeName}
            </p>
            <p className="text-[12px] text-[#3E332C] mt-0.5 leading-snug">
              {belemUnit.address}
            </p>
            {belemUnit.complement && (
              <p className="text-[11px] text-[#5C4E45] mt-0.5">
                {belemUnit.complement}
              </p>
            )}
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function ClinicLocationMap() {
  const { brand, contact } = SITE_CONFIG;
  const belemUnit = contact.units[0];
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inViewport, setInViewport] = useState(false);
  const [imagesReady, setImagesReady] = useState(() => areImagesReady());

  useEffect(() => {
    if (imagesReady) return;
    return onImagesReady(() => setImagesReady(true));
  }, [imagesReady]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldLoadMap = imagesReady && inViewport;

  const hasValidApiKey =
    Boolean(MAPS_API_KEY) && MAPS_API_KEY !== "MY_GOOGLE_MAPS_API_KEY";

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[280px] bg-[var(--color-beige-soft)]"
    >
      {shouldLoadMap &&
        (hasValidApiKey ? (
          <APIProvider
            apiKey={MAPS_API_KEY!}
            libraries={["marker"]}
            language="pt-BR"
            region="BR"
          >
            <GoogleMap
              mapId="DEMO_MAP_ID"
              defaultCenter={contact.coordinates}
              defaultZoom={16}
              disableDefaultUI={true}
              gestureHandling="cooperative"
              internalUsageAttributionIds={["gmp_mcp_codeassist_v1_aistudio"]}
              className="w-full h-full"
            >
              <ClinicPinMarker />
            </GoogleMap>
          </APIProvider>
        ) : (
          <iframe
            title={`${brand.name} — ${belemUnit.address}`}
            src={contact.googleMapsEmbedUrl}
            loading="lazy"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="w-full h-full border-0"
          />
        ))}
    </div>
  );
}
