# Winter 2027 sign-up form

The live form: https://forms.gle/3cHNj4AASWR863VM7 (also dartmouthaisafety.org/signup).
These are the notes it was built from, for making next term's.

## Title and description

**DAISI Winter 2027 Reading Group Sign-Up**

> Six weeks on why advanced AI could go badly and what we can do about it. We meet once a week
> for 100 minutes over free (good) dinner, starting the week of January 25. We read together in the
> session, so there's nothing to prepare, and no CS or AI background is needed. Open to anyone
> at Dartmouth, undergrad or grad.
>
> Sign-ups close Wednesday, January 20. Filling this out doesn't commit you to anything; we'll
> be in touch before it starts.

## Questions

Keep the fall form's first two and its last one; replace the times question; add three.

1. **Name.** Short answer, required. (Keep.)
2. **Dartmouth email.** Short answer, required. (Keep.) Turn on response validation: Text,
   Email.
3. **Year and major, or grad program.** Short answer, optional. (New.)
4. **Why are you interested in AI safety? (A few sentences, no right answer.)** Paragraph,
   required. (Keep.)
5. **When could you make it?** Checkbox grid, required. (Replaces the Monday times question.)
   Description: "Sessions are 100 minutes with dinner. Check every start time that works,
   even ones that are only okay."
   - Rows: Sunday, Monday, Tuesday, Wednesday, Thursday
   - Columns: 5:00 pm, 5:30 pm, 6:00 pm, 6:30 pm, 7:00 pm
   - In the grid's ⋮ menu, leave "Require a response in each row" off.
6. **Anything else about timing?** Short answer, optional. (New.) Description: "For example,
   none of these work, or you have practice on Tuesdays."
7. **Any dietary restrictions?** Short answer, optional. (New.)
8. **How did you hear about us?** Checkboxes, optional. (New.) Options: GroupMe, A friend,
   Poster, Email, A class, Other.
9. **Is there anyone you know who might be interested? If so, please include their name and
   email.** Paragraph, optional. (Keep.) Email the people named while sign-ups are open.

## Settings

- **Presentation, confirmation message:** "Thanks for signing up! Join the GroupMe so you don't
  miss anything: https://groupme.com/join_group/117505859/LufWp3ve"
- **Responses:** link to a spreadsheet, and turn on email notifications for new responses
  (Responses tab, ⋮).
- Don't require sign-in or collect email addresses automatically: the email question covers it.
- Publish, then copy the responder link (Send, link icon, shorten URL).
- On January 21, turn off "Accepting responses" and set `signupUrl` to the GroupMe, or take the
  sign-up off the site.
