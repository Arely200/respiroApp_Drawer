import React from "react";
import ReflectionScreen from "../components/ReflectionScreen";
import WavesArt from "../components/WavesArt";

export default function CalmaScreen() {
  return (
    <ReflectionScreen
      eyebrow="03 — Calma"
      title="Estás donde "
      titleAccent="necesitas estar"
      art={<WavesArt />}
      body="Como el agua, tus pensamientos pueden agitarse y luego asentarse otra vez. No estás atrapado en cómo te sientes ahora. Esto también es temporal, y mereces tratarte con la misma paciencia que le darías a alguien que quieres."
      tag="🌊  Vuelve cuando lo necesites"
    />
  );
}
