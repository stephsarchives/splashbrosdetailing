import React from "react";
import { MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLocationCtx, type LocationId } from "@/context/LocationContext";

const locations = Object.values(siteConfig.locations);

export function LocationToggle({
  variant = "default",
  className = "",
}: {
  variant?: "default" | "onDark";
  className?: string;
}) {
  const { location, setLocation } = useLocationCtx();

  const shell =
    variant === "onDark"
      ? "border-white/20 bg-white/10 backdrop-blur-sm"
      : "border-border bg-muted";
  const inactive =
    variant === "onDark"
      ? "text-white/70 hover:text-white"
      : "text-muted-foreground hover:text-foreground";

  return (
    <div className={`inline-flex gap-1 p-1 rounded-full border ${shell} ${className}`}>
      {locations.map((loc) => {
        const active = location === loc.id;
        return (
          <button
            key={loc.id}
            onClick={() => setLocation(loc.id as LocationId)}
            aria-pressed={active}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-200 ${
              active ? "bg-primary text-primary-foreground shadow-sm" : inactive
            }`}
          >
            <MapPin className="w-4 h-4" />
            {loc.name}
            {loc.comingSoon && (
              <span className="text-[10px] font-bold normal-case opacity-80">· Soon</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
