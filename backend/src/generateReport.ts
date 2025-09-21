import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer';
import config from './config.json';
import { getByPath, classify } from './utils';
import { findBySessionId } from './data';

const reportsDir = path.join(__dirname, '..', 'reports');
if (!fs.existsSync(reportsDir)) fs.mkdirSync(reportsDir);

export async function generatePdfForSession(session_id: string) {
  const session = findBySessionId(session_id);
  if (!session) throw new Error('session not found');
  const assessmentId = session.assessment_id;
  const cfg: any = (config as any)[assessmentId];
  if (!cfg) throw new Error('no config for assessment id: ' + assessmentId);

  let html = `<!doctype html><html><head><meta charset="utf-8"><title>${cfg.title}</title>
  <style>body{font-family: Arial, sans-serif; padding:20px;} h1{color:#111} .section{margin-bottom:18px} .field{margin:6px 0}</style>
  </head><body>`;
  html += `<h1>${cfg.title}</h1>`;
  html += `<p><strong>Session ID:</strong> ${session_id}</p>`;

  for (const section of cfg.sections) {
    html += `<div class="section"><h2>${section.title}</h2>`;
    for (const field of section.fields) {
      const raw = getByPath(session, field.path);
      let display = raw;
      const clsRanges = cfg.classifications && cfg.classifications[field.label];
      let cls = undefined;
      if (clsRanges && raw !== undefined) {
        const num = Number(raw);
        if (!isNaN(num)) cls = classify(num, clsRanges);
      }
      html += `<div class="field"><strong>${field.label}:</strong> ${display ?? 'N/A'}${cls ? ' ('+cls+')' : ''}</div>`;
    }
    html += `</div>`;
  }

  html += `<footer><p>Generated: ${new Date().toISOString()}</p></footer>`;
  html += `</body></html>`;

  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle0' });
  const outPath = path.join(reportsDir, `${session_id}.pdf`);
  await page.pdf({ path: outPath, format: 'A4', printBackground: true });
  await browser.close();
  return outPath;
}
