const PRODUCTION_BASE_URL = "https://masflopsquecabras.github.io/ONBOARD-2026-02";

export const MFQC_CONFIG = {
  onboardingQrUrl: `${PRODUCTION_BASE_URL}/`,
  displayUrl: PRODUCTION_BASE_URL.replace(/^https?:\/\//, ""),
  posterUrl: `${PRODUCTION_BASE_URL}/posters/`,
  repositoryUrl: "https://github.com/MasFLOPSQueCabras/ONBOARD-2026-02",
  githubOrgUrl: "https://github.com/MasFLOPSQueCabras",
  contactEmail: "i.bermudezl@uniandes.edu.co",
} as const;

export const MFQC_COPY = {
  season: "2026–2027",
  tagline: "Supercómputo, GPUs, Mojo 🔥 y sistemas de ultra baja latencia.",
  pillarsLine: "Linux Bare-Metal & RDMA • GPUs & Mojo 🔥 • Profiling & eBPF • Ciencia e IA",
  roadmapLine: "Tras CARLA 2026, rumbo a SC, CARLA y ASC 2027",
  lecturesLine: "Lectures abiertas de Mojo 🔥 + talleres prácticos en Uniandes",
} as const;

export const INVITATION_DEFAULTS = {
  eventDate: "Por confirmar · 2027-1",
  eventTime: "Por confirmar (COT)",
  eventLocation: "Auditorio Mario Laserna (ML) / Híbrido",
  presentationUrl: MFQC_CONFIG.onboardingQrUrl,
  posterUrl: MFQC_CONFIG.posterUrl,
  contactEmail: MFQC_CONFIG.contactEmail,
} as const;
