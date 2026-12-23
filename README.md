# The Invoice That Almost Got Paid: Deekshitha parasu

## The problem, in my words

Accounts staff should not have to retype every invoice field or trust a model's answer without checking it. This tool reads an invoice, shows the source beside the extracted fields, checks the data with independent rules, and leaves the final decision with a person. It does not initiate or approve payment.

## Questions I asked (and the answers), and questions I'd still ask

I have not interviewed city council staff, so I have no answers from a customer. The challenge brief says that staff receive PDF and scanned invoices, need structured invoice data, and need to spot information that should be reviewed, including possible duplicates. Questions and working assumptions are recorded in [Questions & Assumptions](docs/questions-and-assumptions.md).

## Assumptions I made

- A clerk remains responsible for the final decision. `validated` is an application review status, not payment approval.
- Missing required fields and arithmetic or duplicate errors should be visible to the clerk.
- A duplicate is currently an exact supplier name plus invoice number match inside one organization.
- When the model cannot read a value clearly, it should return null rather than inventing a value.
- The sample documents in this repository are synthetic. No real council or supplier documents are included.

## What I built and how to run it

The project is an npm workspace with a React 19/Vite frontend, an Express/TypeScript API, MongoDB/Mongoose persistence, and a shared Zod data contract. PDFs and images are sent from the backend to Gemini. CSV and TXT files use deterministic parsers. Validation rules independently check required fields, dates, line math, totals, duplicates, and VAT rates.

### Requirements

- Node.js 22 or newer and npm
- MongoDB (the included Compose setup uses MongoDB 7; MongoDB Atlas can be used with a connection URI)
- Gemini API key for PDF/image extraction only
- Redis is optional for local development; without `REDIS_URL`, the API uses an in-process queue

### Windows local setup

Open PowerShell in the `smartdocs` project root:

```powershell
Copy-Item .env.example .env
npm install
```

Edit `.env` and set `MONGO_URI` and `JWT_SECRET` (at least 16 characters). Add `GEMINI_API_KEY` to use PDF or image extraction. Keep `.env` out of Git.

Start MongoDB using the method used to install it. Then start the API and frontend from the project root:

```powershell
npm run dev
```

The frontend is at `http://localhost:5173`; the API is at `http://localhost:3000`. The frontend proxy targets `127.0.0.1:3000` to avoid an IPv6 `localhost` mismatch on Windows. The API health endpoint is `http://localhost:3000/api/v1/health`.

To run the processes in separate terminals, use the project root for both:

```powershell
npm run dev -w @invoice-parser/api
```

```powershell
npm run dev -w @invoice-parser/web
```

To run with Docker Compose instead (Docker Desktop required):

```powershell
docker compose up --build
```

Compose serves the UI at `http://localhost:8080` and starts MongoDB and Redis as well.

### Test commands

The repository defines these scripts; run them from the project root:

```powershell
npm run lint
npm run typecheck
npm test
npm run eval
npm run build
```

The deterministic eval covers TXT/CSV fixtures and does not call Gemini. A live Gemini check must be performed separately with a PDF or image and a configured API key.

## What I built

- Invoice upload for PDF, PNG/JPG, CSV, and TXT (10 MB maximum)
- Structured extraction of supplier, document number, dates, currency, line items, subtotal, tax, and total
- Original document preview beside extracted fields
- Deterministic validation and same-organization duplicate detection
- Manual correction, confirm, reject, reprocess, and delete actions
- Organization-scoped documents and an audit history

The model's structured response is normalized and checked against the shared Zod schema before storage. Extraction confidence is model-supplied for Gemini and should be treated as a review hint, not a calibrated probability.

## How I checked it works

Manual local checks for five synthetic TXT invoices are summarized in the [verification log](docs/verification-log.md). The observed cases include a clean invoice, missing due date, arithmetic mismatch, and a duplicate pair. The log records the messages and statuses observed in the UI.

**PDF extraction was also checked:** a PDF invoice was uploaded locally and Gemini returned extracted data. The verification log records that result; it does not include the PDF's field-by-field comparison, and scanned-image extraction has not been recorded.

## Known limits

- Five logged TXT cases cover deterministic parsing and validation. One PDF upload confirmed that Gemini returned extracted data, but scanned-image layouts and broader PDF variation have not been checked.
- Exact duplicate matching can miss differences in supplier spelling or invoice-number formatting.
- Missing due dates are currently treated as validation errors.
- Model confidence is not independently calibrated.
- Local file storage is suitable for development, not durable multi-instance production storage. S3-compatible storage is supported through configuration.
- Tax/VAT checks are generic and should be reviewed against a council's jurisdiction and policies.
- A clerk can edit and confirm a document; a validated status is not a payment authorization.
- No accounting or payment-system integration is included.

## How I used AI tools

OpenAI ChatGPT/Codex was used to audit the existing repository, troubleshoot the local setup, make small proxy/logging/review-interface changes, and draft sample invoices and documentation. I reviewed the resulting changes and manually checked the invoice examples in the running UI, including one PDF extraction with Gemini. The AI conversation/transcript should be attached to the submission as requested by the hiring team.

## Questions & Assumptions

See [docs/questions-and-assumptions.md](docs/questions-and-assumptions.md).

## What I'd do next with more time

- Verify Gemini extraction across clean, scanned, and low-quality PDFs and keep a field-by-field error log.
- Tune duplicate normalization and confirm council-specific tax, currency, and rounding policies with staff.
- Add a clear clerk override reason when confirming a document that still has blocking errors.
- Add durable retention and access policies before handling real council invoice data.

## Demo

**Add a deployed link or a 3–5 minute screen recording before submission.** The existing repository README lists a Render demo, but I have not verified that it matches this checkout.
