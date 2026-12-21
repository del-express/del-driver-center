/* Weekly Availability backend.
   execUrl is the public Apps Script web-app address, not a secret.

   EXTERNAL_WEEKS
     Optional map of weekId → Google Form URL.
     Tapping that week on schedule.html opens the form instead of the in-site form.
     The override is ignored once the week has ended (its last day is before today,
     America/New_York), so you can leave an old entry in place.

     weekId is the Monday date, for example "2026-12-07" for Dec 7 – Dec 13.

     To use the in-site form for every week, set EXTERNAL_WEEKS to {}.
     To change the form or add another week, edit this object and push.
*/
window.DEL_AVAILABILITY_CONFIG = {
  execUrl: "https://del-schedule-proxy.caker218.workers.dev",
  EXTERNAL_WEEKS: {}
};
