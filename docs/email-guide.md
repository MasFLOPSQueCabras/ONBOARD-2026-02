# Email Invitation Guide — Más FLOPS que Cabras 🐐

Preview, customize, and export HTML & plain-text invitations for the **Más FLOPS que Cabras** onboarding session.

## 1. Commands

```bash
bun run email:dev    # Live preview at http://localhost:3000
bun run email:build  # Export emails/dist/invitation.html and invitation.txt
```

You can override defaults per export without editing `src/config.ts`:

```bash
bun run email:build -- --name "Carlos" --date "15 feb 2027" --time "4:00 PM (COT)" --location "ML-510"
```

## 2. Customize Event Details

Update `INVITATION_DEFAULTS` in [src/config.ts](../src/config.ts) (shared across preview and export) before running `bun run email:build`:

| Prop              | Default                                    | Description           |
| :---------------- | :----------------------------------------- | :-------------------- |
| `recipientName`   | `"Colega"` / `"{{nombre}}"`                | Recipient name        |
| `eventDate`       | `"Por confirmar · 2027-1"`                 | Session date          |
| `eventTime`       | `"Por confirmar (COT)"`                    | Time and timezone     |
| `eventLocation`   | `"Auditorio Mario Laserna (ML) / Híbrido"` | Room or hybrid link   |
| `presentationUrl` | `MFQC_CONFIG.onboardingQrUrl`              | Live slides URL       |
| `posterUrl`       | `MFQC_CONFIG.posterUrl`                    | Printable posters URL |
| `contactEmail`    | `MFQC_CONFIG.contactEmail`                 | Direct contact email  |

## 3. Send

### Option A: Copy & Paste (Gmail / Outlook Web)

1. Run `bun run email:build` and open `emails/dist/invitation.html` in your browser.
2. Press `Ctrl+A` / `Cmd+A`, then `Ctrl+C` / `Cmd+C`.
3. Paste into a new email in Gmail or Outlook Web.
4. Suggested subject:
   ```text
   Más FLOPS que Cabras 🐐 — Invitación Onboarding HPC & Lectures de Mojo (Uniandes)
   ```

### Option B: Programmatic Sending (Resend)

```ts
import { Resend } from "resend";
import MfqcInvitation from "./emails/MfqcInvitation";

const resend = new Resend(process.env.RESEND_API_KEY);

await resend.emails.send({
  from: "Más FLOPS que Cabras <onboarding@tu-dominio.com>",
  to: ["estudiante@uniandes.edu.co"],
  subject: "Más FLOPS que Cabras 🐐 — Invitación Onboarding HPC & Lectures de Mojo (Uniandes)",
  react: MfqcInvitation({ recipientName: "Carlos" }),
});
```

> For batch sending via Google Sheets + Apps Script, paste the contents of `emails/dist/invitation.html` and replace `{{nombre}}` per row before calling `GmailApp.sendEmail(..., { htmlBody })`.
