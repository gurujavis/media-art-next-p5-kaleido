"use client";

import dynamic from "next/dynamic";

const KaleidoSketch = dynamic(() => import("@/components/KaleidoSketch"), {
  ssr: false,
});

export default function ClientSketch() {
  return <KaleidoSketch />;
}
