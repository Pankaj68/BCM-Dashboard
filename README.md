# BCM dashboard rebuild

This is an incomplete rebuild. The backend fetches the workbook export on demand and every five minutes, dynamically reads all tabs, and keeps the last successful import in memory. It preserves original row order and column positions. It has not been tested against changes or deletions and is not production-ready. This export method requires the workbook to be accessible to the server without interactive authentication; it is not suitable for private data without an authenticated integration.

The supplied Apps Script endpoint exposes only one sheet. The backend uses the workbook export URL to retrieve all tabs. Do not change the existing workbook permissions to make the prototype work without considering who can access the data.

To install when npm is repaired, run `npm install`, then `npm run server`. The frontend, analytics, audit, tests, and deployment configuration still need implementation.
