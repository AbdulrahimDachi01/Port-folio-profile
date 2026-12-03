import { useState } from "react";
import { ICON_BASE } from "../data/content";

export default function TechIcon({ name, icon }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`tech${failed ? " no-icon" : ""}`}>
      {failed ? (
        <span className="fallback">{name.slice(0, 2)}</span>
      ) : (
        <img
          src={`${ICON_BASE}/${icon}.svg`}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
      {name}
    </div>
  );
}
