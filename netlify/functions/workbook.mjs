import * as XLSX from 'xlsx';

export default async function handler(request) {
  if (!['GET', 'POST'].includes(request.method)) return new Response('Method not allowed', { status: 405 });
  try {
    const id = process.env.SPREADSHEET_ID || '1XVKKC3aBjztdhmJozlsuwsiFOt1y2XYwhwMLrEsIpGE';
    const response = await fetch(`https://docs.google.com/spreadsheets/d/${encodeURIComponent(id)}/export?format=xlsx`, { signal: AbortSignal.timeout(25000) });
    if (!response.ok) throw new Error(`Workbook download returned HTTP ${response.status}`);
    const book = XLSX.read(await response.arrayBuffer(), { type: 'array', cellDates: true });
    const sheets = book.SheetNames.map(name => {
      const sheet = book.Sheets[name];
      const grid = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '', raw: false, blankrows: true });
      return { name, headers: grid[0] || [], rows: grid.slice(1).map((cells, index) => ({ rowNumber: index + 2, cells })), merges: sheet['!merges'] || [] };
    });
    if (!sheets.some(sheet => sheet.rows.some(row => row.cells.some(value => value !== '')))) throw new Error('The source workbook is empty');
    return Response.json({ syncedAt: new Date().toISOString(), sheets }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : 'Workbook could not be loaded' }, { status: 502, headers: { 'Cache-Control': 'no-store' } });
  }
}
