# Respiro — Reflexiones (Expo puro, sin React Navigation)

App de ejemplo con navegación tipo **drawer** (menú de cajón) hecha a mano con
la API `Animated` de React Native — sin `@react-navigation`, sin `reanimated`,
sin `gesture-handler`. Esto evita todo el infierno de versiones nativas que
suele romperse al subir de SDK en Expo.

Tres pantallas de reflexión sobre salud mental: **Respirar**, **Gratitud** y
**Calma**, cada una con una ilustración animada en SVG y un texto de reflexión.

## Estructura

```
respiro-app/
├── App.js                 # drawer + navegación hechos a mano (Animated API)
├── theme.js                # colores y espaciados compartidos
├── screens/
│   ├── RespirarScreen.js
│   ├── GratitudScreen.js
│   └── CalmaScreen.js
└── components/
    ├── ReflectionScreen.js # layout compartido (título, texto, tag)
    ├── BreathingArt.js     # círculo animado que "respira"
    ├── PlantArt.js          # planta que se mece
    └── WavesArt.js          # olas animadas
```

## Dependencias (mínimas, a propósito)

Solo lo esencial: `expo`, `react`, `react-native`, `expo-status-bar` y
`react-native-svg` (para las ilustraciones). Nada de navegación externa.

## Cómo correrlo

```bash
npm install
npx expo start -c
```

Escanea el QR con **Expo Go**, o presiona `w` para verlo en el navegador.

## Cómo agregar una cuarta pantalla

1. Crea `screens/NuevaScreen.js` copiando la estructura de cualquiera de las
   existentes (usa `<ReflectionScreen />`).
2. Impórtala en `App.js` y agrégala al arreglo `SCREENS`:
   ```js
   { key: "nueva", num: "04", label: "Nueva", Component: NuevaScreen }
   ```
   Con eso ya aparece sola en el drawer y en los puntos de abajo.

## Si más adelante quieres usar `@react-navigation` de verdad

Es totalmente posible, pero asegúrate de instalar **todo junto en la misma
versión mayor** que corresponda a tu SDK de Expo (usa `npx expo install
@react-navigation/native @react-navigation/drawer` en vez de `npm install`,
así Expo resuelve las versiones compatibles automáticamente).
