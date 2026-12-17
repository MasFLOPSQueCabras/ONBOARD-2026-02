import { INVITATION_DEFAULTS, MFQC_CONFIG, MFQC_COPY } from "../src/config.ts";
import {
  Body,
  Column,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  pixelBasedPreset,
  Preview,
  Row,
  Section,
  Tailwind,
  Text,
} from "react-email";

export interface MfqcInvitationProps {
  recipientName?: string;
  eventDate?: string;
  eventTime?: string;
  eventLocation?: string;
  presentationUrl?: string;
  posterUrl?: string;
  contactEmail?: string;
}

const FONT_DISPLAY =
  "'Syne', 'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif";
const FONT_MONO = "'JetBrains Mono', Consolas, 'SF Mono', Menlo, Monaco, 'Courier New', monospace";
const FONT_BODY =
  "'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

export default function MfqcInvitation({
  recipientName = "Colega",
  eventDate = INVITATION_DEFAULTS.eventDate,
  eventTime = INVITATION_DEFAULTS.eventTime,
  eventLocation = INVITATION_DEFAULTS.eventLocation,
  presentationUrl = INVITATION_DEFAULTS.presentationUrl,
  posterUrl = INVITATION_DEFAULTS.posterUrl,
  contactEmail = INVITATION_DEFAULTS.contactEmail,
}: MfqcInvitationProps) {
  const previewText = `${MFQC_COPY.tagline} Onboarding Más FLOPS que Cabras 🐐 (Uniandes)`;

  return (
    <Html lang="es" dir="ltr">
      <Tailwind
        config={{
          presets: [pixelBasedPreset],
          theme: {
            extend: {
              colors: {
                mfqcBlack: "#000000",
                mfqcCard: "#08080c",
                mfqcYellow: "#ffe600",
                mfqcCyan: "#00f5d4",
                mfqcGray: "#d4d4d8",
              },
            },
          },
        }}
      >
        <Head>
          <meta name="color-scheme" content="light dark" />
          <meta name="supported-color-schemes" content="light dark" />
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@700;800&family=Space+Grotesk:wght@400;700&family=Syne:wght@800&display=swap"
          />
          <style>{`
            :root {
              color-scheme: light dark;
              supported-color-schemes: light dark;
            }
            .mfqc-text-white { color: #ffffff !important; }
            .mfqc-text-yellow { color: #ffe600 !important; }
            .mfqc-text-cyan { color: #00f5d4 !important; }
            .mfqc-text-gray { color: #d4d4d8 !important; }
          `}</style>
        </Head>

        <Body
          style={{
            margin: "0",
            padding: "0",
            backgroundColor: "#000000",
            fontFamily: FONT_BODY,
            color: "#ffffff",
          }}
        >
          <Preview>{previewText}</Preview>

          <Container
            style={{
              maxWidth: "600px",
              margin: "24px auto",
              backgroundColor: "#08080c",
              border: "4px solid #ffe600",
              boxShadow: "6px 6px 0px #00f5d4",
              padding: "28px",
            }}
          >
            {/* Top Bar — matches SlideHeader & Posters */}
            <Section
              style={{
                borderBottom: "2px solid rgba(255, 255, 255, 0.2)",
                paddingBottom: "14px",
              }}
            >
              <Row>
                <Column>
                  <span
                    style={{
                      display: "inline-block",
                      backgroundColor: "#ffe600",
                      color: "#000000",
                      padding: "4px 10px",
                      fontFamily: FONT_MONO,
                      fontSize: "11px",
                      fontWeight: 800,
                      letterSpacing: "1px",
                      textTransform: "uppercase",
                      boxShadow: "3px 3px 0px #00f5d4",
                    }}
                  >
                    MFQC // SUPERCOMPUTING
                  </span>
                </Column>
                <Column align="right">
                  <Text
                    className="mfqc-text-cyan"
                    style={{
                      margin: "0",
                      fontFamily: FONT_MONO,
                      fontSize: "11px",
                      fontWeight: 700,
                      letterSpacing: "1px",
                      color: "#00f5d4",
                      textTransform: "uppercase",
                    }}
                  >
                    UNIANDES • {MFQC_COPY.season}
                  </Text>
                </Column>
              </Row>
            </Section>

            {/* Greeting & Hero Title (single occurrence, Syne 800) */}
            <Section style={{ marginTop: "24px", marginBottom: "20px" }}>
              <Text
                className="mfqc-text-gray"
                style={{
                  margin: "0 0 12px 0",
                  fontFamily: FONT_MONO,
                  fontSize: "13px",
                  color: "#d4d4d8",
                }}
              >
                Hola, <strong style={{ color: "#ffffff", fontWeight: 800 }}>{recipientName}</strong>
              </Text>

              <Heading
                as="h1"
                className="mfqc-text-white"
                style={{
                  margin: "0",
                  fontFamily: FONT_DISPLAY,
                  fontSize: "30px",
                  fontWeight: 800,
                  lineHeight: "1.22",
                  letterSpacing: "-0.03em",
                  color: "#ffffff",
                }}
              >
                Más{" "}
                <span
                  style={{
                    backgroundColor: "#ffe600",
                    color: "#000000",
                    padding: "2px 10px",
                    fontWeight: 800,
                    boxShadow: "4px 4px 0px #00f5d4",
                    display: "inline-block",
                  }}
                >
                  FLOPS
                </span>{" "}
                que Cabras 🐐
              </Heading>

              <Text
                className="mfqc-text-gray"
                style={{
                  marginTop: "16px",
                  marginBottom: "0",
                  fontSize: "15px",
                  lineHeight: "1.6",
                  color: "#d4d4d8",
                  fontFamily: FONT_BODY,
                }}
              >
                <strong className="mfqc-text-yellow" style={{ color: "#ffe600", fontWeight: 700 }}>
                  {MFQC_COPY.tagline}
                </strong>{" "}
                Te invitamos a la sesión de onboarding del semillero de supercómputo y HPC de la
                Universidad de los Andes.
              </Text>
            </Section>

            {/* Pillars */}
            <Section
              style={{
                marginTop: "20px",
                marginBottom: "20px",
                borderLeft: "4px solid #00f5d4",
                backgroundColor: "#101018",
                padding: "16px 18px",
              }}
            >
              <Text
                className="mfqc-text-cyan"
                style={{
                  margin: "0",
                  fontFamily: FONT_MONO,
                  fontSize: "11px",
                  fontWeight: 800,
                  color: "#00f5d4",
                  textTransform: "uppercase",
                  letterSpacing: "1.2px",
                }}
              >
                ¿QUÉ APRENDERÁS EN EL SEMILLERO?
              </Text>
              <Text
                style={{
                  marginTop: "10px",
                  marginBottom: "0",
                  fontSize: "14px",
                  lineHeight: "1.7",
                  color: "#f4f4f5",
                  fontFamily: FONT_BODY,
                }}
              >
                • <strong style={{ color: "#ffffff" }}>Infra-DevOps &amp; Redes:</strong> Linux
                bare-metal, BMC, InfiniBand/RDMA y Slurm.
                <br />•{" "}
                <strong style={{ color: "#ffffff" }}>GPUs, Aceleradores &amp; Mojo 🔥:</strong>{" "}
                kernels paralelos, hardware heterogéneo y{" "}
                <strong style={{ color: "#ffe600" }}>lectures abiertas de Mojo</strong>.
                <br />• <strong style={{ color: "#ffffff" }}>
                  Profiling &amp; Bajo Nivel:
                </strong>{" "}
                perf, Nsight, eBPF y <em>mechanical sympathy</em>.
                <br />• <strong style={{ color: "#ffffff" }}>
                  Competencias Internacionales:
                </strong>{" "}
                {MFQC_COPY.roadmapLine}.
              </Text>
            </Section>

            {/* Event Details */}
            <Section
              style={{
                marginTop: "20px",
                marginBottom: "24px",
                border: "2px solid #ffe600",
                backgroundColor: "#000000",
                padding: "18px",
                boxShadow: "4px 4px 0px #ffe600",
              }}
            >
              <Text
                className="mfqc-text-yellow"
                style={{
                  margin: "0 0 12px 0",
                  fontFamily: FONT_MONO,
                  fontSize: "11px",
                  fontWeight: 800,
                  letterSpacing: "1.2px",
                  color: "#ffe600",
                  textTransform: "uppercase",
                }}
              >
                DATOS DEL ENCUENTRO
              </Text>

              {[
                ["Fecha:", eventDate],
                ["Hora:", eventTime],
                ["Lugar:", eventLocation],
              ].map(([label, value], index) => (
                <Row key={label} style={{ marginBottom: index < 2 ? "8px" : "0" }}>
                  <Column style={{ width: "80px" }}>
                    <Text
                      style={{
                        margin: "0",
                        fontFamily: FONT_MONO,
                        fontSize: "12px",
                        fontWeight: 700,
                        color: "#a1a1aa",
                      }}
                    >
                      {label}
                    </Text>
                  </Column>
                  <Column>
                    <Text
                      className="mfqc-text-white"
                      style={{
                        margin: "0",
                        fontFamily: FONT_MONO,
                        fontSize: "13px",
                        fontWeight: 800,
                        color: "#ffffff",
                      }}
                    >
                      {value}
                    </Text>
                  </Column>
                </Row>
              ))}
            </Section>

            {/* Action Buttons */}
            <Section style={{ marginTop: "20px", marginBottom: "24px" }}>
              <Row>
                <Column align="center" style={{ padding: "6px" }}>
                  <table
                    border={0}
                    cellPadding={0}
                    cellSpacing={0}
                    role="presentation"
                    style={{ margin: "0 auto", boxShadow: "4px 4px 0px #00f5d4" }}
                  >
                    <tbody>
                      <tr>
                        <td
                          align="center"
                          style={{
                            backgroundColor: "#ffe600",
                            border: "2px solid #ffe600",
                            padding: "12px 20px",
                          }}
                        >
                          <a
                            href={presentationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              fontFamily: FONT_MONO,
                              fontSize: "12px",
                              fontWeight: 800,
                              color: "#000000",
                              textDecoration: "none",
                              display: "inline-block",
                              boxSizing: "border-box",
                              lineHeight: "1.2",
                            }}
                          >
                            Abrir Slides Interactivas
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </Column>

                <Column align="center" style={{ padding: "6px" }}>
                  <table
                    border={0}
                    cellPadding={0}
                    cellSpacing={0}
                    role="presentation"
                    style={{ margin: "0 auto", boxShadow: "4px 4px 0px #ffe600" }}
                  >
                    <tbody>
                      <tr>
                        <td
                          align="center"
                          style={{
                            backgroundColor: "#000000",
                            border: "2px solid #00f5d4",
                            padding: "12px 20px",
                          }}
                        >
                          <a
                            href={posterUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              fontFamily: FONT_MONO,
                              fontSize: "12px",
                              fontWeight: 800,
                              color: "#00f5d4",
                              textDecoration: "none",
                              display: "inline-block",
                              boxSizing: "border-box",
                              lineHeight: "1.2",
                            }}
                          >
                            Ver Cartel Imprimible
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </Column>
              </Row>
            </Section>

            <Hr
              style={{
                marginTop: "20px",
                marginBottom: "20px",
                border: "none",
                borderBottom: "1px solid rgba(255, 255, 255, 0.2)",
              }}
            />

            {/* Footer */}
            <Section>
              <Text
                style={{
                  margin: "0",
                  textAlign: "center",
                  fontFamily: FONT_MONO,
                  fontSize: "11px",
                  lineHeight: "1.7",
                  color: "#a1a1aa",
                }}
              >
                Semillero de Supercómputo &amp; HPC • Universidad de los Andes
                <br />
                Contacto directo:{" "}
                <Link
                  href={`mailto:${contactEmail}`}
                  style={{ color: "#ffe600", textDecoration: "underline" }}
                >
                  {contactEmail}
                </Link>
                <br />
                Código &amp; proyectos:{" "}
                <Link
                  href={MFQC_CONFIG.repositoryUrl}
                  style={{ color: "#00f5d4", textDecoration: "underline" }}
                >
                  GitHub @MasFLOPSQueCabras
                </Link>
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}

MfqcInvitation.PreviewProps = {
  ...INVITATION_DEFAULTS,
  recipientName: "Estudiante Uniandes",
} satisfies MfqcInvitationProps;
