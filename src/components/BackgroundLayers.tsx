import React from "react";

const BackgroundLayers = () => {
  return (
    <div className="fixed inset-0 -z-[100] pointer-events-none overflow-hidden">
      {/* base dark gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background-primary to-background-secondary" />

      {/* subtle radial accent glow */}
      <div className="absolute inset-0 radial-accent" />

      {/* noise / grain overlay */}
      <div className="grain" />

      {/* subtle edge vignette for depth */}
      <div className="vignette" />

      {/* optional animated gradient layer controlled via css variable */}
      <div className="absolute inset-0 animated-gradient" />
    </div>
  );
};

export default BackgroundLayers;