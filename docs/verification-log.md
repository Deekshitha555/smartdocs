# Verification Log

Manual UI verification of synthetic TXT invoices on the local development app, 22 December 2026. These cases exercise the deterministic TXT parser and validation rules. They do **not** verify Gemini extraction from PDF or scans.

| # | Invoice / case | Actual result observed | What was wrong or flagged | How I checked it | Outcome |
|---:|---|---|---|---|---|
| 1 | `verification-01-clean.txt` — clean invoice | Extracted supplier, invoice number, dates, two line items, USD totals; status `validated`, 0 issues. | No discrepancy observed. | Compared displayed fields with the source file and checked 90 + 60 = 150, then 150 + 12 = 162. | Pass |
| 2 | `verification-02-missing-due-date.txt` — due date omitted | Due date remained blank; UI showed “Due date is missing”; status `needs review`, 1 issue. | Required due date was absent from the source. | Checked the source file, which has no due-date line, against the blank field and validation message. | Pass: correctly flagged |
| 3 | `verification-03-math-mismatch.txt` — subtotal inconsistent | UI showed “Subtotal mismatch. Sum of items is 100, but document says 95”; status `needs review`, 1 issue. | Source subtotal is $95.00, while line amounts sum to $100.00. | Recalculated 2 × 40 + 1 × 20 = 100 and compared it with the source subtotal. Subtotal + tax still matches the stated total. | Pass: correctly flagged |
| 4 | `verification-04-duplicate-first.txt` — first invoice in duplicate pair | Uploaded before the copy; it was present for the duplicate lookup. No duplicate issue was reported on the first upload. | None on the first upload. | Confirmed the first supplier/number pair was present before uploading the matching copy. | Pass |
| 5 | `verification-05-duplicate-copy.txt` — matching copy | UI showed “Duplicate document detected: Cedar Grove Office Supplies Ltd. already has SD-VERIFY-DUP-1044”; status `needs review`, 1 issue. | Same supplier name and invoice number as case 4. | Compared supplier and invoice number in both source files and confirmed they match. | Pass: correctly flagged |

## Gemini/PDF verification still needed

No PDF or scanned-image extraction result is recorded here yet. Before claiming AI extraction verification, upload a synthetic PDF or scan with a configured `GEMINI_API_KEY`, compare each extracted field and line item with the source, and add the actual model result—including any errors—to this log. Do not replace this note with an expected result.

## Test limits

- These are synthetic, hand-formatted TXT invoices; they do not represent layout variation in real scans.
- Results were checked in the UI, not against production invoice data.
- Automated tests and the full project check scripts were not run as part of this manual log.
