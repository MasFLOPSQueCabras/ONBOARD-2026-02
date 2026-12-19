# syntax=docker/dockerfile:1.20
FROM docker.io/oven/bun:1.5.0-slim@sha256:87bb0c95059d336a4f0eeb75385e4035a6027e7323ac0d91587c2fa83e44123d AS bun

FROM mcr.microsoft.com/playwright:v1.66.1-resolute@sha256:07fc423d482c7c7f6d901f2f0ed3b1c8d091210f10d413a4ea03d8d3a24ec8d7

LABEL org.opencontainers.image.source="https://github.com/MasFLOPSQueCabras/ONBOARD-2026-02" \
      org.opencontainers.image.description="Bun + Playwright (Chromium, Firefox, WebKit) dev and CI environment"

COPY --from=bun /usr/local/bin/bun /usr/local/bin/bun
RUN ln -s /usr/local/bin/bun /usr/local/bin/bunx

ENV PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 \
    BUN_INSTALL_CACHE_DIR=/tmp/bun-cache

WORKDIR /workspace
USER pwuser
