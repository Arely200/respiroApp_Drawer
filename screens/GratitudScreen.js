import React from "react";
import ReflectionScreen from "../components/ReflectionScreen";
import PlantArt from "../components/PlantArt";

export default function GratitudScreen() {
  return (
    <ReflectionScreen
      eyebrow="02 — Gratitud"
      title="Lo pequeño "
      titleAccent="también cuenta"
      art={<PlantArt />}
      body="Hoy, nombra tres cosas simples que salieron bien: un café caliente, un mensaje amable, un rato de silencio. La gratitud no niega lo difícil, pero recuerda que no es lo único que existe."
      tag="🌱  Anota una hoy"
    />
  );
}
