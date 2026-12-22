// data/pictures.ts
// Responsibility: what each matching/counting picture shows, for screen
// readers. (Sequencing pictures are described in sequencing.json.)

import type { Localized } from "@/i18n/language";

export const PICTURES: Readonly<Record<string, Localized>> = {
  "dinosaur/dinosaur1.png": { ne: "लामो घाँटी भएको डायनोसोर", en: "Long-necked dinosaur" },
  "dinosaur/dinosaur2.png": { ne: "टी-रेक्स", en: "T. rex" },
  "dinosaur/dinosaur3.png": { ne: "सिङ भएको डायनोसोर", en: "Horned dinosaur" },
  "dinosaur/dinosaur4.png": { ne: "कडा ढाड भएको डायनोसोर", en: "Armoured dinosaur" },
  "vehicle/vehicle1.png": { ne: "हवाईजहाज", en: "Aeroplane" },
  "vehicle/vehicle2.png": { ne: "ट्रक", en: "Truck" },
  "vehicle/vehicle3.png": { ne: "रेल", en: "Train" },
  "vehicle/vehicle4.png": { ne: "कार", en: "Car" },
  "animal/animal1.png": { ne: "बिरालो", en: "Cat" },
  "animal/animal2.png": { ne: "गाई", en: "Cow" },
  "animal/animal3.png": { ne: "कुकुर", en: "Dog" },
  "animal/animal4.png": { ne: "हात्ती", en: "Elephant" },
};
