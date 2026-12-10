import type { APICosmeticSpec, CosmeticKind } from "@mutualzz/types";

export interface CosmeticTemplate {
  key: string;
  group: "pride";
  kind: CosmeticKind;
  spec: APICosmeticSpec;
}

const flagRing = (stops: string[]): APICosmeticSpec => ({
  layers: [
    {
      type: "ring",
      stops,
      thickness: 0.06,
      style: "smooth",
      offset: null,
      animation: null,
    },
  ],
});

const DECORATION_TEMPLATES: CosmeticTemplate[] = [
  {
    key: "rainbow",
    group: "pride",
    kind: "decoration",
    spec: flagRing([
      "#E40303",
      "#FF8C00",
      "#FFED00",
      "#008026",
      "#004CFF",
      "#732982",
    ]),
  },
  {
    key: "philadelphia",
    group: "pride",
    kind: "decoration",
    spec: flagRing([
      "#000000",
      "#784F17",
      "#E40303",
      "#FF8C00",
      "#FFED00",
      "#008026",
      "#004CFF",
      "#732982",
    ]),
  },
  {
    key: "transgender",
    group: "pride",
    kind: "decoration",
    spec: flagRing(["#5BCEFA", "#F5A9B8", "#FFFFFF", "#F5A9B8", "#5BCEFA"]),
  },
  {
    key: "bisexual",
    group: "pride",
    kind: "decoration",
    spec: flagRing(["#D60270", "#D60270", "#9B4F96", "#0038A8", "#0038A8"]),
  },
  {
    key: "pansexual",
    group: "pride",
    kind: "decoration",
    spec: flagRing(["#FF218C", "#FFD800", "#21B1FF"]),
  },
  {
    key: "nonbinary",
    group: "pride",
    kind: "decoration",
    spec: flagRing(["#FCF434", "#FFFFFF", "#9C59D1", "#2C2C2C"]),
  },
  {
    key: "lesbian",
    group: "pride",
    kind: "decoration",
    spec: flagRing([
      "#D52D00",
      "#EF7627",
      "#FF9A56",
      "#FFFFFF",
      "#D162A4",
      "#B55690",
      "#A30262",
    ]),
  },
  {
    key: "asexual",
    group: "pride",
    kind: "decoration",
    spec: flagRing(["#000000", "#A3A3A3", "#FFFFFF", "#800080"]),
  },
  {
    key: "aromantic",
    group: "pride",
    kind: "decoration",
    spec: flagRing(["#3DA542", "#A7D379", "#FFFFFF", "#A9A9A9", "#000000"]),
  },
  {
    key: "aroace",
    group: "pride",
    kind: "decoration",
    spec: flagRing(["#E28C00", "#ECCD00", "#FFFFFF", "#62AEDC", "#203856"]),
  },
  {
    key: "genderfluid",
    group: "pride",
    kind: "decoration",
    spec: flagRing(["#FF76A4", "#FFFFFF", "#C011D7", "#000000", "#2F3CBE"]),
  },
  {
    key: "agender",
    group: "pride",
    kind: "decoration",
    spec: flagRing([
      "#000000",
      "#BCC4C7",
      "#FFFFFF",
      "#B7F684",
      "#FFFFFF",
      "#BCC4C7",
      "#000000",
    ]),
  },
  {
    key: "genderqueer",
    group: "pride",
    kind: "decoration",
    spec: flagRing(["#B57EDC", "#FFFFFF", "#4A8123"]),
  },
  {
    key: "intersex",
    group: "pride",
    kind: "decoration",
    spec: {
      layers: [
        {
          type: "ring",
          stops: ["#FFD800"],
          thickness: 0.08,
          style: "smooth",
          offset: null,
          animation: null,
        },
        {
          type: "ring",
          stops: ["#7902AA"],
          thickness: 0.025,
          style: "smooth",
          offset: -0.03,
          animation: null,
        },
      ],
    },
  },
];

const INTERSEX_STOPS = ["#FFD800", "#7902AA", "#FFD800"];

const flagStops = (template: CosmeticTemplate) => {
  if (template.key === "intersex") return INTERSEX_STOPS;
  const [firstLayer] = template.spec.layers;
  return firstLayer?.type === "ring" ? firstLayer.stops : [];
};

const flagFill = (stops: string[]): APICosmeticSpec => ({
  layers: [{ type: "fill", stops, angle: 90 }],
});

const flagFrame = (stops: string[]): APICosmeticSpec => ({
  layers: [
    {
      type: "ring",
      stops,
      thickness: 0.03,
      style: "smooth",
      offset: 0.02,
      animation: null,
    },
  ],
});

export const COSMETIC_TEMPLATES: CosmeticTemplate[] = [
  ...DECORATION_TEMPLATES,
  ...DECORATION_TEMPLATES.map((template) => ({
    key: template.key,
    group: template.group,
    kind: "nameplate" as const,
    spec: flagFill(flagStops(template)),
  })),
  ...DECORATION_TEMPLATES.map((template) => ({
    key: template.key,
    group: template.group,
    kind: "profileEffect" as const,
    spec: flagFill(flagStops(template)),
  })),
  ...DECORATION_TEMPLATES.map((template) => ({
    key: template.key,
    group: template.group,
    kind: "profileFrame" as const,
    spec: flagFrame(flagStops(template)),
  })),
];
