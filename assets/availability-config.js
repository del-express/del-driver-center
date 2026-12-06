/* Weekly Availability backend.
   execUrl is the public Apps Script web-app address, not a secret.

   SCHEDULE_MODE
     "external" — every weekly-schedule entry opens SCHEDULE_EXTERNAL_URL
                  (the previous Google Form). The site does not call /exec.
     "builtin"  — use the in-site weekly form on schedule.html (calls /exec).

   To switch back to the in-site form, change SCHEDULE_MODE to "builtin".
*/
window.DEL_AVAILABILITY_CONFIG = {
  execUrl: "https://script.google.com/macros/s/AKfycbyQ0LZOgiZRf8jhmstG-127Jcsltoo2VDUvKS5oyVkrk3gQrF0Cvdcx6BSHEcrM8InzeQ/exec",
  SCHEDULE_MODE: "external",
  SCHEDULE_EXTERNAL_URL: "https://forms.gle/YYy21yLoNy1YFLpXA"
};
