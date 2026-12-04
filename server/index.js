import express from 'express';
import * as XLSX from 'xlsx';

const app = express();
const spreadsheetId = process.env.SPREADSHEET_ID || '1XVKKC3aBjztdhmJozlsuwsiFOt1y2XYwhwMLrEsIpGE';
let lastGood = null;
let lastError = null;

async function sync() {
  const url = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(spreadsheetId)}/export?format=xlsx`;
  const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`Workbook download returned HTTP ${response.status}`);
  const book = XLSX.read(await response.arrayBuffer(), { type: 'array', cellDates: true });
  if (!book.SheetNames.length) throw new Error('Workbook contains no worksheets');
  const sheets = book.SheetNames.map(name => {
    const sheet = book.Sheets[name];
    const grid = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '', raw: false, blankrows: true });
    return { name, headers: grid[0] || [], rows: grid.slice(1).map((cells, index) => ({ rowNumber: index + 2, cells })), merges: sheet['!merges'] || [] };
  });
  if (!sheets.some(sheet => sheet.rows.some(row => row.cells.some(value => value !== '')))) throw new Error('Workbook is empty; retaining previous data');
  lastGood = { syncedAt: new Date().toISOString(), sheets };
  lastError = null;
  return lastGood;
}

app.get('/api/data', async (_req, res) => {
  if (!lastGood) {
    try { await sync(); } catch (error) { lastError = error.message; }
  }
  if (!lastGood) return res.status(503).json({ error: lastError });
  res.json({ ...lastGood, error: lastError });
});
app.post('/api/refresh', async (_req, res) => {
  try { res.json(await sync()); } catch (error) { lastError = error.message; res.status(502).json({ error: lastError, lastSuccessfulSync: lastGood?.syncedAt || null }); }
});
setInterval(() => sync().catch(error => { lastError = error.message; }), 300000).unref();
app.listen(Number(process.env.PORT || 3001), '127.0.0.1', () => console.log('BCM data service running'));
