"use client";

const ASSET_PATH =
  "/themes/magic/elements/forbidden-forest";

export default function Patronus() {
  return (
    <div
      data-object="patronus"
      className="pointer-events-none invisible absolute bottom-[20%] left-1/2 w-[450px] -translate-x-1/2 opacity-0"
    >
      {/* Ball of magical light */}
      <div
        data-patronus-orb
        className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: `radial-gradient(
            circle,
            #ffffff 0%,
            #d5f3ff 15%,
            #70caff 35%,
            rgba(30, 140, 255, 0.5) 55%,
            transparent 75%
          )`,
          boxShadow: "0 0 60px 15px rgba(70, 170, 255, 0.5)",
        }}
      />

      {/* Surrounding magical glow */}
      <div
        data-patronus-aura
        className="absolute inset-0 rounded-full"
        style={{
          background: `radial-gradient(
            ellipse,
            rgba(120, 210, 255, 0.35) 0%,
            rgba(40, 140, 255, 0.15) 40%,
            transparent 75%
          )`,
          filter: "blur(25px)",
        }}
      />

      {/* Stag */}
      <img
        data-patronus-stag
        src={`${ASSET_PATH}/stag-patronus.png`}
        alt="Stag Patronus"
        draggable={false}
        className="relative h-auto w-full select-none mix-blend-screen"
      />
    </div>
  );
}