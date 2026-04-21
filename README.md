# Qatar HR Operations

A browser-based HR operations app tailored for companies working in Qatar.

## What it includes

- Employee master records with QID, Arabic name, contract, department, salary, bank, and document expiry fields.
- Multi-company switching with separate settings, employee data, leave, payroll, and document tracking per company.
- Leave request workflow with pending, approved, and rejected lanes.
- Payroll generator with WPS-style CSV export for bank review.
- Compliance dashboard for RP, work permit, passport, and health card expiry.
- End-of-service estimate using configurable days per service year.
- Company settings, JSON backup export, and JSON import.

## Run

Open `index.html` in a browser, or serve this folder with any static server.

All data is stored in the browser with `localStorage`.

## Notes

The Qatar-specific defaults are operational placeholders. Verify labour, payroll, WPS, public holiday, and settlement rules with the current official requirements and your bank before using this in production.
