import React, { createContext, useContext, useState } from "react";
import { siteConfig } from "@/config/site";

export type LocationId = keyof typeof siteConfig.locations;
export type LocationData = (typeof siteConfig.locations)[LocationId];

const DEFAULT = siteConfig.defaultLocation as LocationId;

const LocationContext = createContext<{
  location: LocationId;
  setLocation: (id: LocationId) => void;
}>({ location: DEFAULT, setLocation: () => {} });

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useState<LocationId>(DEFAULT);
  return (
    <LocationContext.Provider value={{ location, setLocation }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocationCtx() {
  return useContext(LocationContext);
}

/** The full config object for the currently-selected location. */
export function useCurrentLocation(): LocationData {
  const { location } = useLocationCtx();
  return siteConfig.locations[location];
}

/**
 * Where a Book button should go for a location + service.
 * If the location is "coming soon" or has no link yet, we send people to the
 * phone instead of a dead Cal.com link.
 */
export function bookTarget(
  loc: LocationData,
  key: "dropOff" | "mobile" | "boat"
): { href: string; newTab: boolean; callToBook: boolean } {
  const link = loc.booking[key];
  if (loc.comingSoon || !link) {
    return { href: loc.phoneHref, newTab: false, callToBook: true };
  }
  return { href: link, newTab: true, callToBook: false };
}
