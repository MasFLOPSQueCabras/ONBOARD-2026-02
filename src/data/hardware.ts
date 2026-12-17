export interface HardwareFact {
  display: string;
  basis: string;
  sourceUrl: string;
  referenceDate: string;
}

interface HardwareMetric extends HardwareFact {
  value: number;
}

export interface HardwareTier {
  id: string;
  name: string;
  shortName: string;
  color: string;
  capability: HardwareFact;
  bandwidth?: HardwareMetric;
  power?: HardwareMetric;
}

const apple = "https://support.apple.com/en-us/121553";
const nvidia = "https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5090/";
const hgx =
  "https://docs.nvidia.com/enterprise-reference-architectures/hgx-ai-factory/latest/components.html";
const dgx = "https://docs.nvidia.com/dgx/dgxb300-user-guide/introduction-to-dgxb300.html";
const nvl = "https://www.nvidia.com/en-us/data-center/gb300-nvl72/";
// Reference dates identify when specifications were checked, or the historical benchmark date.
const checked = "2026-10-26";

export const HARDWARE_TIERS: readonly HardwareTier[] = [
  {
    id: "laptop",
    name: "MacBook Pro M4 Max (2024)",
    shortName: "M4 Max",
    color: "var(--color-mfqc-yellow)",
    capability: {
      display: "Hasta 128 GB unificada",
      basis: "Memoria compartida CPU/GPU (48, 64 o 128 GB); no es VRAM dedicada.",
      sourceUrl: apple,
      referenceDate: checked,
    },
    bandwidth: {
      value: 546,
      display: "546 GB/s",
      basis: "Memoria unificada del SoC",
      sourceUrl: apple,
      referenceDate: checked,
    },
  },
  {
    id: "desktop",
    name: "GeForce RTX 5090",
    shortName: "RTX 5090",
    color: "var(--color-mfqc-cyan)",
    capability: {
      display: "32 GB GDDR7",
      basis: "VRAM dedicada de 1 GPU; acota el tamaño de modelos en una sola tarjeta.",
      sourceUrl: nvidia,
      referenceDate: checked,
    },
    bandwidth: {
      value: 1792,
      display: "1,792 GB/s",
      basis: "Memoria GDDR7 de una GPU",
      sourceUrl: nvidia,
      referenceDate: checked,
    },
    power: {
      value: 575,
      display: "575 W",
      basis: "TGP de la tarjeta; no del PC completo",
      sourceUrl: nvidia,
      referenceDate: checked,
    },
  },
  {
    id: "hpc-node",
    name: "DGX B300 · 8 GPU",
    shortName: "8× B300",
    color: "var(--color-mfqc-pink)",
    capability: {
      display: "2,304 GB HBM3e",
      basis: "Memoria HBM3e agregada en 1 nodo: 8 × 288 GB conectadas por NVLink.",
      sourceUrl: hgx,
      referenceDate: checked,
    },
    bandwidth: {
      value: 64000,
      display: "Hasta 64 TB/s",
      basis: "Suma de memoria HBM de 8 GPU; no NVLink",
      sourceUrl: hgx,
      referenceDate: checked,
    },
    power: {
      value: 14500,
      display: "14.5 kW",
      basis: "Potencia especificada del sistema DGX B300",
      sourceUrl: dgx,
      referenceDate: checked,
    },
  },
  {
    id: "rack",
    name: "GB300 NVL72",
    shortName: "GB300 NVL72",
    color: "var(--color-mfqc-purple)",
    capability: {
      display: "20 TB HBM3e",
      basis: "Memoria HBM3e agregada de 72 GPU en un dominio NVLink de rack (130 TB/s).",
      sourceUrl: nvl,
      referenceDate: checked,
    },
    bandwidth: {
      value: 576000,
      display: "Hasta 576 TB/s",
      basis: "Suma de memoria GPU del rack; NVLink: 130 TB/s",
      sourceUrl: nvl,
      referenceDate: checked,
    },
  },
];

const rubinSource = "https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/";
const dsxSource =
  "https://nvidianews.nvidia.com/news/nvidia-introduces-dsx-pod-ai-factories-to-accelerate-europes-infrastructure-deployment";

export const VERA_RUBIN_FACTS: readonly HardwareFact[] = [
  {
    display: "72 GPU Rubin + 36 CPU Vera",
    basis: "Configuración de un rack Vera Rubin NVL72.",
    sourceUrl: rubinSource,
    referenceDate: checked,
  },
  {
    display: "20.7 TB HBM4 · 1,400 TB/s",
    basis: "Capacidad y ancho de banda agregados de memoria GPU del rack.",
    sourceUrl: rubinSource,
    referenceDate: checked,
  },
  {
    display: "216 TB/s · NVLink 6",
    basis: "Interconexión agregada entre GPU; distinta del ancho de banda HBM4.",
    sourceUrl: rubinSource,
    referenceDate: checked,
  },
];

export const DSX_POD_FACTS: readonly HardwareFact[] = [
  {
    display: "Fábrica de IA modular",
    basis:
      "Sistemas Vera Rubin, red, cableado, potencia y refrigeración líquida integrados y validados antes del envío.",
    sourceUrl: dsxSource,
    referenceDate: "2026-10-21",
  },
  {
    display: "GTC Berlín · 21 oct 2026",
    basis: "Anuncio del diseño de referencia DSX POD; entregas previstas a comienzos de 2027.",
    sourceUrl: dsxSource,
    referenceDate: "2026-10-21",
  },
  {
    display: "Desde 14 días en sitio",
    basis:
      "Plazo anunciado por NVIDIA con el sitio y sus servicios ya preparados; no incluye su construcción.",
    sourceUrl: dsxSource,
    referenceDate: "2026-10-21",
  },
];

interface DsxPodSpec {
  label: string;
  value: string;
  detail: string;
  accent: "yellow" | "cyan" | "pink";
}

export const DSX_POD_SPECS: readonly DsxPodSpec[] = [
  {
    label: "GPUs",
    value: "504",
    detail: "7 racks × 72 GPU Rubin",
    accent: "yellow",
  },
  {
    label: "CPUs",
    value: "252",
    detail: "7 racks × 36 CPU Vera",
    accent: "cyan",
  },
  {
    label: "FLOPS (IA)",
    value: "25.2 EFLOPS",
    detail: "NVFP4 · 3.6 EFLOPS/rack",
    accent: "yellow",
  },
  {
    label: "CONSUMO",
    value: "~1.2 MW",
    detail: "800 VDC · líquido 45 °C",
    accent: "pink",
  },
  {
    label: "MEMORIA",
    value: "145 TB",
    detail: "HBM4 GPU · 7 × 20.7 TB",
    accent: "cyan",
  },
  {
    label: "BW POR RACK",
    value: "1,400 TB/s",
    detail: "HBM4 · 216 TB/s NVLink 6",
    accent: "yellow",
  },
  {
    label: "BW AGREGADO",
    value: "9.8 PB/s",
    detail: "HBM4 ×7 · 1.5 PB/s NVLink",
    accent: "cyan",
  },
  {
    label: "PRECIO (EST.)",
    value: "~$35M–$50M",
    detail: "Estimación USD · 7 racks + infra",
    accent: "pink",
  },
];
