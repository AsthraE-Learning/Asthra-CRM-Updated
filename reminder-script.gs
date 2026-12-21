// Asthra CRM email reminders (Google Apps Script). Setup steps are in README.md.
// Emails are ONLY sent to the addresses listed here.
const ALLOWED = ['you@example.com'];

function setup() {            // run once from the editor
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('sendDue').timeBased().everyMinutes(1).create();
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const t = JSON.parse(e.postData.contents);
    const store = PropertiesService.getScriptProperties();
    const key = 'task_' + String(t.id).slice(0, 80);
    if (t.cancel) { store.deleteProperty(key); return reply({ ok: true }); }
    const to = String(t.to || '').toLowerCase();
    if (ALLOWED.map(a => a.toLowerCase()).indexOf(to) < 0) return reply({ ok: false, error: to + ' is not in the ALLOWED list of the script' });
    if (isNaN(Date.parse(t.at))) return reply({ ok: false, error: 'Bad date' });
    store.setProperty(key, JSON.stringify({ to: to, at: t.at, subject: String(t.subject).slice(0, 200), body: String(t.body).slice(0, 2000) }));
    return reply({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function sendDue() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return;
  try {
    const store = PropertiesService.getScriptProperties();
    const all = store.getProperties();
    Object.keys(all).filter(k => k.indexOf('task_') === 0).forEach(k => {
      const t = JSON.parse(all[k]);
      if (Date.parse(t.at) > Date.now()) return;
      MailApp.sendEmail(t.to, t.subject, t.body);
      store.deleteProperty(k);
    });
  } finally {
    lock.releaseLock();
  }
}

function reply(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
