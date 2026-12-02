# ANTOR RIFT Gaming Universe

A responsive React + Vite gaming hub with Firebase Firestore and Firebase Authentication.

## Included
- Premium dark black / purple responsive website
- Your supplied ANTOR RIFT logo and profile photo
- Games library with game/community links and application toggle
- Public application form stored in Firestore
- Discord interview link after application
- Giveaway entries and giveaway cards
- Announcements / news
- Live channel links
- Gaming quiz / Fun Zone
- Firebase email/password admin login
- Admin dashboard: review applications, update statuses, add games, enable/disable applications, publish giveaways/news, update links
- Firestore security rules

## 1. Install and run on Windows
1. Extract the ZIP.
2. Open the extracted `ANTOR_RIFT_Gaming_Universe` folder in VS Code.
3. Open Terminal > New Terminal.
4. Run:
   ```bash
   npm install
   npm run dev
   ```
5. Open the `Local: http://localhost:5173/` address shown in the terminal.

## 2. Connect your existing Firebase project
1. Open Firebase Console and select your existing project.
2. Open Project settings (gear icon) > General > Your apps.
3. If you already registered a Web App, copy its Firebase config. Otherwise click Add app > Web.
4. Open `src/firebase.js` and replace each `PASTE_...` placeholder with the values from your Firebase Web App config.
5. In Firebase Console > Authentication > Sign-in method, enable Email/Password.
6. In Firestore Database, create the database if it does not exist.
7. Open Firestore Rules, paste the contents of this project's `firestore.rules`, and click Publish.

Firebase web config is intended to be included in a browser app. Security comes from Firestore Rules, not hiding the config.

## 3. Give your account Admin access
Do this only for your own trusted account:
1. Sign in once using the Admin button on your website after Firebase is connected.
2. Firebase Console > Authentication > Users: find your account and copy its UID.
3. Firestore Database > Start collection: collection ID `admins`.
4. Set the document ID to the exact UID you copied.
5. Add a boolean field: `enabled` = `true`.
6. Save. Sign out and sign in again on the website.

Do not create an `admins` document for other people. The website's security rules prevent users from granting themselves admin access.

## 4. Enable application email notifications (optional)
Applications are saved in Firestore even if email notification is not configured.
1. Create an EmailJS account with help from a parent/guardian if needed.
2. Create an email service and a template that sends to your own address.
3. Template variables used by this app: `applicant_name`, `applicant_email`, `game_name`, `discord_name`, `message`, `to_email`.
4. Copy `.env.example` to `.env` and fill the three EmailJS values.
5. Restart `npm run dev`.

EmailJS public keys are browser-side identifiers. Never put Firebase Admin SDK credentials, service-account JSON, private keys or passwords in this website.

If EmailJS is not configured, the application still saves to Firestore and you can reply from Admin Dashboard > Applications using the applicant's email address.

## 5. Customize your website
- Replace images in `public/images/` if you want different branding.
- Add games from Admin Dashboard > Games. Toggle `Application Open` for games that should appear in the application form.
- Update Discord interview, YouTube, Facebook and Twitch URLs in Admin Dashboard > Site Settings.
- Giveaway and announcement posts are managed from their matching Admin tabs.

## 6. Build for hosting
Run:
```bash
npm run build
```
The deployable website is created in the `dist` folder.

For Firebase Hosting:
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Run `firebase login`
3. Run `firebase init hosting` in this project folder.
4. Choose `dist` as the public directory and configure it as a single-page app.
5. Run `npm run build` then `firebase deploy`.

## Important notes
- `localhost` is only your own computer. It is not yet a public website. Hosting and a domain are separate final steps.
- The initial game catalog is based on the game icons you shared. Some store URLs are general official destinations; update any specific game/community URLs from Admin Settings or by editing the game records.
- Facebook/Twitch URLs are blank until you add your own channel links.
- Live status detection, direct mail inbox/reply inside the dashboard, image uploads and automatic giveaway winner selection are not included in this first release. The dashboard has a safe `mailto:` reply action and can be expanded later.
- Before collecting public applications or giveaway entries, publish a privacy notice and clear eligibility/rules. Avoid collecting unnecessary personal information.
