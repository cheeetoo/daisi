// Everything site-wide that you will want to change lives here. The reading list is in
// src/data/curriculum.ts.

export const site = {
  name: 'DAISI',
  fullName: 'Dartmouth AI Safety Initiative',
  url: 'https://dartmouthaisafety.org',
  // The one sentence under the name on the home page.
  tagline: 'DAISI is a group of Dartmouth students working to reduce catastrophic risks from advanced AI.',
  description:
    'DAISI is a Dartmouth student group working to reduce catastrophic risks from advanced AI. We run a six-week reading group, open to undergrads and grad students.',

  // Contact. Email links copy the address to the clipboard (see Base.astro).
  organizer: 'Finn Cairns ’29',
  email: 'finnigan.cairns.29@dartmouth.edu',
  groupMeUrl: 'https://groupme.com/join_group/117505859/LufWp3ve',
  // Google Calendar appointment page, for one-on-one chats.
  bookingUrl: 'https://calendar.app.google/pEXY8EznBbkprutR6',
  // Where dartmouthaisafety.org/qr sends people. Printed QR codes point at /qr, so change this
  // (and redeploy) to repoint them without reprinting anything.
  qrUrl: 'https://groupme.com/join_group/117505859/LufWp3ve',

  // The reading group sign-up form. dartmouthaisafety.org/signup redirects here too.
  signupUrl: 'https://forms.gle/3cHNj4AASWR863VM7',

  // This term's reading group. The weekly readings are in src/data/curriculum.ts.
  group: {
    // Wednesday of week 3. Winter classes start Tuesday, January 5.
    signupsClose: 'Wednesday, January\u00a020',
    // Week 4 (the week of January 25), the Monday after sign-ups close. Reads "starting ...".
    starts: 'the week of January\u00a025 (week\u00a04)',
    // How long each session is.
    length: '100 minutes',
  },
};
