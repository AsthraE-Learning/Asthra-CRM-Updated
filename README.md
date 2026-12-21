# Asthra E-Learning CRM

Enquiries, lead stages/sources, counsellor follow-ups, admissions, fees and receipts, courses and batches, reports, WhatsApp/SMS/email/call links.

## 1. Publish on GitHub Pages
1. Create a repository on github.com (e.g. `asthra-crm`).
2. **Add file → Upload files**, drop in all these files, then **Commit**.
3. **Settings → Pages → Deploy from a branch → main / (root) → Save**.
4. After a minute or two it is live at `https://YOUR-USERNAME.github.io/asthra-crm/`.

It starts in **demo mode**: sample data, saved only in that browser. Do not use demo mode for real student records.

## 2. Turn on shared data and staff logins (Supabase)
1. Create a project at supabase.com.
2. In `supabase.sql`, change the name and email in the last statement, then run the whole file in **SQL Editor**.
3. **Authentication → Users → Add user** with the same email and a password (tick auto-confirm).
4. **Authentication → Sign In / Providers**: turn **off** "Allow new users to sign up".
5. Copy the Project URL and the **anon / publishable** key into `config.js` and commit.
   Never use the `service_role` / secret key: the file is public.
6. Sign in, add your courses, batches and staff.

For each new staff member: create the login in Supabase, then add the same email under **Settings** in the CRM.

| Role | Can do |
|---|---|
| admin | Everything, including courses, staff and deletes |
| counsellor | Enquiries, follow-ups, admissions; view fees |
| accountant | The above plus collect fees |

To remove someone, remove them in the CRM **and** delete their login in Supabase.

## 3. Calls and messages
- **Call** uses a `tel:` link. On Windows, set up Microsoft **Phone Link** and choose it as the app for calls.
- **WhatsApp / SMS / Email** open the app with a template filled in; a staff member presses send. History records that the message was opened, not that it was delivered.
- Nothing is sent automatically. That needs a paid WhatsApp Business API / SMS / email provider and a server-side function to hold its secret keys.

## Tasks and reminders
Open a lead → **+ Add task** → choose date and time.

- **Phone / desktop notification:** turn on under **Settings**. It appears while the CRM is open in the browser (a phone may pause a background tab). Upload `sw.js` next to `index.html` so phones can show it. On iPhone, first use Share → Add to Home Screen.
- **With the CRM closed:** use **Google Calendar** or **Phone calendar** on the task and save the event; your calendar's notification settings then apply.
- **Automatic email:**
  1. Under **Settings** in the CRM, give each staff member their real email.
  2. Go to script.google.com → New project, paste `reminder-script.gs`, and put those emails in `ALLOWED`. Save.
  3. Choose the function `setup` → **Run**, and approve the permissions.
  4. **Deploy → New deployment → Web app**, Execute as **Me**, Who has access **Anyone**. Copy the URL ending `/exec`.
  5. Paste it in CRM **Settings** on each device. Keep the URL private.

  Emails come from your Google account and count against Google's daily sending limit. Editing a lead's name or phone does not update an already scheduled email.

## Importing old enquiries
**Enquiries → Import CSV**. Required columns: `name`, `phone`. Optional: `parentPhone, email, course, source, stage, description, createdDate, counsellor, followUp` (dates as YYYY-MM-DD).

## Good to know
- Data refreshes when you switch pages. If two people edit the same record at once, the last save wins.
- Take a backup regularly (**Settings → Download backup**) and check your Supabase plan's limits and pause policy.
