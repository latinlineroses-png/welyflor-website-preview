// Welyflor website contact form -> Gmail (temporary, owner 2026-12-13; replaced by Microsoft 365 later).
// Paste into script.google.com while signed in to Welyflor's Google account. KEY must equal the Cloudflare
// secret GMAIL_RELAY_KEY. Deploy > New deployment > Web app: Execute as "Me", Who has access "Anyone".
const KEY = 'PUT-THE-KEY-HERE';
const TO = 'sven@welyflor.com';   // where every website message goes for now

function doPost(e) {
  var d;
  try { d = JSON.parse(e.postData.contents); } catch (x) { return out_({ ok: false, error: 'bad' }); }
  if (!d || d.key !== KEY) return out_({ ok: false, error: 'key' });
  var opt = { name: 'Welyflor website' };
  if (/^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/.test(String(d.replyTo || ''))) opt.replyTo = String(d.replyTo);
  GmailApp.sendEmail(TO, String(d.subject || 'Website message').slice(0, 200), String(d.body || '').slice(0, 20000), opt);
  return out_({ ok: true });
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
// Run once from the editor (select "authorize", press Run) so Google asks for the Gmail permission.
function authorize() { GmailApp.getAliases(); }
