# Questions & Assumptions

## Questions I asked and answers received

I have not interviewed city council accounts staff, so I have not received answers directly from the customer. The following points are stated in the challenge brief:

| Question | Answer stated in the challenge brief |
|---|---|
| What documents arrive today? | Supplier invoices, including PDFs and scanned documents. |
| What should the tool extract? | Vendor, invoice number, invoice and due dates, line items, quantities, unit prices, subtotal, tax, and total. |
| Who makes the final decision? | A clerk. The AI must assist the clerk and must not automatically approve payment. |
| What incident motivates the work? | An invoice was paid twice, so possible duplicates need attention. |

## Questions I would ask council staff

1. Which invoice formats, languages, currencies, and tax systems are most common? Are multi-page invoices and handwritten notes in scope?
2. What makes two invoices duplicates for your process? Should supplier names and invoice numbers be normalized, and should amount/date also be considered?
3. Which missing fields or arithmetic problems should block confirmation? Can clerks override a flag, and what reason must they record?
4. What does “approved” mean in your process? Is it only a review outcome, or does another system authorize payment?
5. What confidence or evidence does a clerk need to trust a field? Should they see source-page locations or highlighted text?
6. How long may the original invoice and extracted data be retained? Who can access them, and what audit history is required?
7. What are expected file sizes, daily volumes, response times, and availability needs?
8. Does the tool need to integrate with a payment/accounting system, or is export for manual entry sufficient?
9. Which accessibility, browser, hosting, residency, and security requirements apply to council data?

## Assumptions used for this prototype

| Area | Assumption | Current implementation / consequence |
|---|---|---|
| Human decision | A clerk makes the final decision; the prototype does not initiate payment. | Review, edit, confirm, and reject actions exist. `validated` is an application status, not payment approval. |
| Files | PDF and common PNG/JPG scans are sufficient for the first demonstration. | PDF, PNG, JPG/JPEG, CSV, and TXT are accepted; uploads are capped at 10 MB. |
| Unclear extraction | Missing or ambiguous values should remain null and be reviewed. | Gemini prompt says not to guess; deterministic required-field rules flag missing values. |
| Due date | Due date is required for a clean validation result until staff say otherwise. | A missing due date produces an error and `needs_review`. |
| Arithmetic | Explicit line amounts and document totals are checked independently of Gemini. | Line math and total checks run when their required values are present. |
| Duplicate definition | Same organization, exact supplier name, and exact invoice number is a duplicate. | A duplicate is an error; spelling or punctuation variants may be missed. |
| Tax | Generic VAT checks are a prototype default, not council policy. | Validate these rules with the council's jurisdiction before production use. |
| Data | Only synthetic sample invoices are used for this demonstration. | Do not upload real council or supplier invoices without approved data handling and retention arrangements. |
| Deployment | A single-process local/demo deployment is acceptable for a short challenge. | In-memory queue and local storage are available; multi-instance production needs Redis and durable object storage. |
| Confidence | Model confidence is a prompt-generated hint, not a statistically calibrated probability. | Clerks should inspect the original even when confidence is high. |

## Unresolved items

Council-specific duplicate policy, tax rules, data retention, hosting/security requirements, and payment-system integration remain unconfirmed. The prototype should not be treated as production-ready until those answers are obtained and the implementation is adjusted.
