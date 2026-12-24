/**
 * 100Bold Free AI Search Audit: report delivery trigger.
 *
 * Watches the "Audit Queue" tab every 5 minutes and does two jobs:
 *   1. Gives every new row without a report_id the next free ID
 *      (PROD-0005, PROD-0006... or TEST-xxxx for TEST rows), so the audit
 *      automation picks it up. IDs are never reused.
 *   2. When a row reaches status HTML_READY with a link in html_report_url
 *      (column P), sends it to the MinAI inbound webhook once. The MinAI
 *      workflow then saves the link on the contact and emails the customer.
 *
 * Install (Extensions > Apps Script in the Masterfile):
 *   1. Paste this file, save.
 *   2. Project Settings > Script properties > add
 *        MINAI_WEBHOOK_URL = <the Inbound Webhook URL from the MinAI workflow>
 *   3. While building the MinAI workflow, run "sendSample" once so the
 *      Inbound Webhook trigger receives a sample request.
 *   4. When the workflow is ready, run "setup" once (approve access).
 *      setup marks every row that already has a report as sent, so old
 *      reports are never emailed, then checks the sheet every 5 minutes.
 *
 * Nothing in this file is secret. Do not paste the webhook URL here.
 */

const SHEET_NAME = 'Audit Queue';
const MODES_TO_SEND = ['PROD', 'TEST']; // remove 'TEST' once testing is done
const SENT_PREFIX = 'sent_';
const READY_STATUS = 'HTML_READY';

function setup() {
  webhookUrl_(); // fails early if the property is missing
  let marked = 0;
  rows_().forEach(function (r) {
    if (r.html_report_url && r.email) { markSent_(r); marked++; }
  });
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'checkReports') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('checkReports').timeBased().everyMinutes(5).create();
  Logger.log('Ready. Existing rows marked as sent: ' + marked);
}

function checkReports() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return;
  try {
    assignReportIds_();
    const url = webhookUrl_();
    rows_().forEach(function (r) {
      if (!r.html_report_url || !r.email) return;
      if (String(r.status).trim().toUpperCase() !== READY_STATUS) return;
      if (MODES_TO_SEND.indexOf(String(r.mode).trim().toUpperCase()) === -1) return;
      if (isSent_(r)) return;
      const payload = {
        report_id: r.report_id,
        business_name: r.business_name,
        website_url: r.website_url,
        target_market: r.target_market,
        email: String(r.email).trim(),
        mode: r.mode,
        status: r.status,
        html_report_url: String(r.html_report_url).trim(),
        live_report_url: r.live_report_url,
        sheet_row: r._row
      };
      const res = UrlFetchApp.fetch(url, {
        method: 'post',
        contentType: 'application/json',
        payload: JSON.stringify(payload),
        muteHttpExceptions: true
      });
      const code = res.getResponseCode();
      if (code >= 200 && code < 300) {
        markSent_(r);
        Logger.log('Sent row ' + r._row + ' (' + payload.email + ')');
      } else {
        Logger.log('Webhook failed for row ' + r._row + ': ' + code + ' ' + res.getContentText().slice(0, 200));
      }
    });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Run once while building the MinAI workflow: sends one sample request so the
 * Inbound Webhook trigger can be saved and its fields can be mapped. Uses the
 * last TEST row in the sheet. Does not mark anything as sent.
 */
function sendSample() {
  const tests = rows_().filter(function (r) { return String(r.mode).trim().toUpperCase() === 'TEST' && r.email; });
  const r = tests[tests.length - 1] || {};
  const payload = {
    report_id: r.report_id || 'SAMPLE',
    business_name: r.business_name || 'Sample Company',
    website_url: r.website_url || 'https://www.example.com',
    target_market: r.target_market || 'Austin, Texas, USA',
    email: String(r.email || '').trim(),
    mode: 'TEST',
    status: 'HTML_READY',
    html_report_url: r.html_report_url || 'https://100bold.co/free-ai-search-audit',
    live_report_url: r.live_report_url || '',
    sheet_row: r._row || 0
  };
  const res = UrlFetchApp.fetch(webhookUrl_(), {
    method: 'post', contentType: 'application/json',
    payload: JSON.stringify(payload), muteHttpExceptions: true
  });
  Logger.log('Sample sent: ' + res.getResponseCode() + ' ' + JSON.stringify(payload));
}

/** Run by hand to email one row again, e.g. resendRow(5). */
function resendRow(rowNumber) {
  const r = rows_().filter(function (x) { return x._row === rowNumber; })[0];
  if (!r) throw new Error('Row not found: ' + rowNumber);
  PropertiesService.getScriptProperties().deleteProperty(key_(r));
  checkReports();
}

/** Fill report_id for rows that have a website but no ID yet. */
function assignReportIds_() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const values = sh.getDataRange().getDisplayValues();
  const header = values[0].map(function (h) { return String(h).trim(); });
  const col = { id: header.indexOf('report_id'), web: header.indexOf('website_url'), mode: header.indexOf('mode') };
  if (col.id < 0 || col.web < 0 || col.mode < 0) throw new Error('Missing report_id, website_url or mode column');
  const props = PropertiesService.getScriptProperties();
  const max = {};
  values.slice(1).forEach(function (row) {
    const m = String(row[col.id]).trim().match(/^([A-Z]+)-(\d+)$/);
    if (m) max[m[1]] = Math.max(max[m[1]] || 0, parseInt(m[2], 10));
  });
  values.slice(1).forEach(function (row, i) {
    if (String(row[col.id]).trim() || !String(row[col.web]).trim()) return;
    const prefix = String(row[col.mode]).trim().toUpperCase() === 'TEST' ? 'TEST' : 'PROD';
    const last = Math.max(max[prefix] || 0, parseInt(props.getProperty('last_' + prefix) || '0', 10));
    const next = last + 1;
    const id = prefix + '-' + ('000' + next).slice(-4);
    sh.getRange(i + 2, col.id + 1).setValue(id);
    max[prefix] = next;
    props.setProperty('last_' + prefix, String(next));
    Logger.log('Row ' + (i + 2) + ' got report_id ' + id);
  });
}

function rows_() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const values = sh.getDataRange().getDisplayValues();
  const header = values.shift().map(function (h) { return String(h).trim(); });
  return values.map(function (row, i) {
    const o = { _row: i + 2 };
    header.forEach(function (h, j) { o[h] = row[j]; });
    return o;
  });
}

function key_(r) {
  const raw = [r.created_at, String(r.email).trim().toLowerCase(), String(r.html_report_url).trim()].join('|');
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, raw);
  return SENT_PREFIX + bytes.map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
}

function isSent_(r) { return !!PropertiesService.getScriptProperties().getProperty(key_(r)); }
function markSent_(r) { PropertiesService.getScriptProperties().setProperty(key_(r), new Date().toISOString()); }

function webhookUrl_() {
  const u = PropertiesService.getScriptProperties().getProperty('MINAI_WEBHOOK_URL');
  if (!u) throw new Error('Add the script property MINAI_WEBHOOK_URL first.');
  return u;
}
