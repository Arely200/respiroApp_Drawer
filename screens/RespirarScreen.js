import React from "react";
import ReflectionScreen from "../components/ReflectionScreen";
import BreathingArt from "../components/BreathingArt";

export default function RespirarScreen() {
  return (
    <ReflectionScreen
      eyebrow="01 — Respirar"
      title="Inhala calma, "
      titleAccent="exhala tensión"
      art={<BreathingArt />}
      body="No tienes que resolverlo todo ahora mismo. Solo necesitas este respiro: cuatro segundos entrando, cuatro segundos saliendo. Tu cuerpo sabe cómo calmarse si le das el espacio para hacerlo."
      tag="🫁  30 segundos de pausa"
    />
  );
}
