# MtaaAlert screenshot capture checklist

This directory is reserved for genuine screenshots captured from a running MtaaAlert build. Do not use fabricated UI images or sample data that could be mistaken for real public reports.

## Planned captures
- [ ] mtaaalert-landing-login.png — landing header and sign-in form.
- [ ] mtaaalert-registration.png — account creation form using test-only details.
- [ ] mtaaalert-report-form.png — authenticated report submission form.
- [ ] mtaaalert-community-feed.png — report cards and status labels.
- [ ] mtaaalert-mobile-home.png — responsive layout on a phone.
- [ ] mtaaalert-android-device.png — Android app on a test device after the native project is generated.

## Capture rules
1. Run the application and capture the actual rendered interface.
2. Use synthetic test accounts and fictional test reports.
3. Remove personal information, private locations and authentication tokens.
4. Prefer PNG files with descriptive kebab-case names.
5. Add screenshots to this directory and embed them in the root README using relative paths.
6. Include alt text that explains what the screen shows.
7. Update this checklist when each screenshot is committed.

Example Markdown image:
![Screenshot of the MtaaAlert report form showing category, title, description and area fields.](docs/screenshots/mtaaalert-report-form.png)

The README marks screenshots as pending because no verified runtime capture has been taken yet.
