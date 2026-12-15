# PRIVACY POLICY

**Last updated:** December 15, 2026  
**Application:** 12 Cross Testers (Package: `com.ntt.crosstest`)  
**Developer:** NTT Dev Team (NTT Apps)  
**Contact email:** firstntt90@gmail.com  
**App information page:** [https://app.netvn.net/en/apps/12-cross-testers](https://app.netvn.net/en/apps/12-cross-testers)

---

### 1. Introduction

**12 Cross Testers** (the "App" or "we") is a community platform that helps Android app developers cross-test their apps (14-day Closed Testing with at least 12 testers, as required by Google Play). The App provides free community features together with optional Credit top-up packages and expanded benefits through Google Play Billing.

We respect your privacy and are committed to protecting personal data in accordance with the principles of transparency, data minimization, and security. This policy explains what data we collect, why we process it, how it is stored, how long it is retained, which third parties are involved, and what rights you have over your personal data.

---

### 2. Information and Data We Collect

When you use 12 Cross Testers, we may collect and process the following categories of data:

#### 2.1. Account and Profile Information
- **Identity information:** Your email address, user identifier (User ID), display name, and avatar URL when you register or sign in with **Google Sign-In** or **Email & Password**.
- **Profile activity information:** Your account role, account lock status (if any), last active date, daily mission completion streak, rank, VIP membership status, and total Credit points.
- **Community display:** Your display name, avatar, rank, public testing statistics, and list of active campaigns may be shown on the leaderboard or public profile page to eligible members in the App. Your personal email address is **not** displayed publicly to other users.

#### 2.2. User-Generated Content
- **Testing campaigns & community missions:** App name, package name, app icon, Google Play Store link, Closed Testing link, app description, update version information, mission requirements, and sample test account information (if the app owner voluntarily provides it to testers).
- **Testing reports & reviews:** Screenshots submitted as testing evidence (compressed, with EXIF metadata removed and perceptual hashes `dHash` / `SHA-256` calculated to detect duplicate images), comments/feedback, ratings (1–5 stars), daily check-in history, and the target app's version update status.
- **Complaints, flags & community arbitration:** Reasons for rejecting reports, campaign violation reports, complaint content, attached images/evidence, and votes by the community arbitration council used to resolve disputes fairly.
- **Daily mission delegation:** Records of daily mission delegations created or received between members (if you use this feature).

#### 2.3. Transaction Data and Credit Logs
- Your Credit balance change history (testing rewards, rank rewards, slot expansion, additional tester rewards, maintenance fees, Credit package top-ups, VIP activation/renewal, refunds, or reversals).
- When you purchase a Credit package through **Google Play Billing**, we receive and store the product package code (`package_id`), order code (`order_id`), transaction verification code (`purchase_token`), and transaction/refund status (including real-time RTDN notifications from Google Play) to reconcile the purchase with the Google Play Developer API and credit or adjust your Credit accurately.
- We do **not** collect, store, or access your payment card number, bank password, or e-wallet information. All payment processing is handled directly by Google Play.

#### 2.4. Device Integrity, Security, and Anti-Fraud Data
To ensure that testing activity comes from real Android devices as required for Google Play Closed Testing, and to prevent emulators, app tampering tools, and abuse through multiple accounts on the same device, the App uses the **Google Play Integrity API**, **Firebase App Check**, and device environment checks:
- **Random installation identifier (`device_install_id`):** A random UUID generated locally for the App installation.
- **One-way hashed device fingerprint:** Created from the Widevine DRM identifier (SHA-256 hashed on the device; raw DRM data is never sent) or by combining the installation identifier with basic hardware parameters, then **one-way hashed again with a security salt on the server**.
- **One-way hashed IP address prefix:** The server reduces the connecting IP address to a network range (`/24` for IPv4 or `/48` for IPv6) and then **one-way hashes it with a salt** for fraud-risk analysis; we do **not store the original IP address** in the device verification data table.
- **Technical & device security signals:** Play Integrity attestation results (device trust level, validity of the Google Play installation, app access risk status), App version code, Android SDK version, GPU renderer/vendor information, CPU architecture (ABI), APK certificate signature, and boolean flags detecting abnormal environments (emulator/QEMU, native bridge, container/app cloning, hook/debugger, hardware keystore/Widevine/camera-telephony support, abnormal battery state, and the local check result for whether motion sensors exist or appear static — raw sensor data is **not** sent to the server).
- This data is used **only for security, anti-fraud, and testing quality purposes**, and absolutely **not** for advertising or cross-app user tracking.

#### 2.5. Telegram Community Chat Feature (Optional)
The App provides two ways to interact with the Telegram community group (`https://t.me/Crosstesters`):
- **Read-Only Preview mode:** The system syncs public messages from the Telegram community group (sender name, message ID, text content, preview thumbnails, and sent/edited times) to our database (limited to approximately the 500 most recent messages) for display to users in the App.
- **Direct sign-in & messaging mode (Telegram TDLib):** If you voluntarily choose to sign in to your personal Telegram account in the App, the official **Telegram TDLib** library transmits your phone number, verification code (OTP), two-step verification password (if any), registered name, message/photo content you send, and basic device information (manufacturer, device model, Android version, and App version) directly to **Telegram** servers. The 12 Cross Testers server does **not** collect, read, or store your phone number, OTP code, or Telegram password.

---

### 3. Device Permissions and On-Device Processing

#### 3.1. Access to Testing App Information (Package Visibility `<queries>`)
The App does **not** use the `QUERY_ALL_PACKAGES` permission. Instead, it only declares `<queries>` elements under Android's standard Package Visibility mechanism to:
- Check whether the **target app** in a testing campaign is installed on the device, read its version (`versionCode`/`versionName`) when verifying update rewards, and check the Google Play installation source (`com.android.vending`) to ensure the testing activity is valid.
- Let you quickly open the app to be tested directly from the App, and help app owners select an installed app on their device to automatically fill in its name/icon when creating a campaign.
- **Commitment:** We do **not** scan or upload to our server a list of all apps installed on your device, and we do not use this information for advertising.

#### 3.2. App Deletion Request Permission (`REQUEST_DELETE_PACKAGES`)
This is used when you voluntarily tap the uninstall button for a completed testing app in your list. Android will always display the device's native confirmation dialog; the App never uninstalls software on its own without your consent.

#### 3.3. Notification Permission (`POST_NOTIFICATIONS`)
On Android 13 and above, the App requests permission to display local notifications for the following purposes:
- Reminders to complete daily missions / check-ins (running periodically around 20:00–20:15 device time if you have not completed them).
- Notifications when a new App version is available (checked periodically every 12 hours through WorkManager).
- Background testing report upload status notifications.

You can enable or disable notifications at any time in the App's **Settings** or in Android system Settings.

#### 3.4. Photo / Photo Library Access
The App uses Android's secure system photo picker (Photo Picker / Content URI) only when you voluntarily select an image to upload as a testing report screenshot, app icon, image to send to the Telegram group, or Google Play Console screenshot. The App does not automatically scan or access your photo library in the background.

#### 3.5. Fully On-Device Artificial Intelligence Processing (Google ML Kit On-Device)
- **Google Group image verification (local OCR):** When an app owner uploads a Play Console screenshot to verify that the testing group email (`testappLV@googlegroups.com`) has been added, the App uses **Google ML Kit Text Recognition** running **100% locally on the device**. This verification image is **not** uploaded to our server.
- **Local interface translation:** When you enable interface translation into another language, the App uses **Google ML Kit Translate** to download the language model to the device and translate interface text directly on the device.

---

### 4. Purposes of Data Use

We use the collected data for the following lawful and specific purposes:
1. Creating, authenticating, and managing user accounts; syncing profiles, ranks, VIP status, and Credit balances.
2. Operating cross-testing campaigns, community missions, daily mission delegation, and complaint resolution through the community arbitration system.
3. Verifying Credit top-up transactions, preventing payment fraud, and processing refunds/reversals based on data from Google Play.
4. Verifying device integrity and detecting emulators, modified App versions, and multiple-account abuse.
5. Sending mission reminder notifications, App update notifications, and important operational/system notifications from administrators.
6. Maintenance, troubleshooting, ensuring system stability, and complying with legal obligations.

We do **not sell** your personal data and do **not** share personal data with third-party advertising networks.

---

### 5. Third-Party Services

To operate the system securely and reliably, the App uses the following reputable service providers (each service is subject to its own privacy policy):
- **Google Sign-In / Android Credential Manager:** Authentication with a Google account.
- **Supabase (Auth, PostgreSQL Database, Edge Functions & Private Storage):** Account authentication, App database storage, server-side logic processing, and storage of testing report images in private storage with Row Level Security (RLS).
- **Firebase Storage / Google Cloud Storage & Firebase App Check:** Storage of testing report screenshots and campaign app icons, and protection of Firebase service connection requests.
- **Google Play Services (Play Billing, Play Integrity API, Play In-App Updates):** In-app payment processing, transaction verification (including RTDN), device/app integrity assessment, and update version detection.
- **Google ML Kit (Text Recognition & Translate):** Local text recognition (OCR) library and on-device translation language model downloads.
- **Telegram (TDLib & Telegram Bot API):** Direct chat connection when a user voluntarily signs in to a Telegram account, and syncing public community group messages to Read-Only mode.

---

### 6. Storage, Data Retention, and Data Security

#### 6.1. Data Retention Periods
We retain data only for as long as necessary for operational and security purposes:
- **Testing report screenshots:**
  - On **Supabase Storage (private bucket)**: automatically stops being displayed after **216 hours (~9 days)** and is physically deleted before **240 hours (10 days)** from creation.
  - On **Firebase Storage / Google Cloud Storage**: automatically deleted after a maximum of **30 days** (the cleanup system runs periodically from day 29 together with an automatic lifecycle policy).
- **Campaign app icons (`app_icons`):** Retained for the campaign's display lifecycle.
- **Completed campaigns:** Retained and cleaned up under the database lifecycle policy (**90 days** after completion).
- **Device integrity verification & anti-fraud data:**
  - Expired challenge codes: automatically deleted after **1 day**.
  - Device attestation records (`device_attestations`) and security event logs (`device_integrity_events`): automatically deleted after **30 days**.
  - Inactive hashed device–account links (`user_device_links`): automatically deleted after **90 days**.
- **Synced preview messages from the Telegram community group:** Periodically cleaned up automatically, keeping only approximately the **500 most recent messages**.
- **Account data, Credit logs, and transactions:** Retained while the account remains active or for the period necessary to reconcile Google Play transactions, resolve disputes, and comply with the law.
- **Local device cache data:** Session snapshots, report drafts, temporary image cache, and translation cache are stored in the App's internal storage (`allowBackup="false"`), are not backed up to Android's default cloud backup, and are deleted when you sign out or choose to clear the cache.

#### 6.2. Security Measures
- All network connections between the App and the server are encrypted over **HTTPS (SSL/TLS)** (`usesCleartextTraffic="false"`).
- The database applies strict **Row Level Security (RLS)**; sensitive data tables (device verification, transactions, administration) are locked against direct access from user devices and are processed only through the server with JWT authentication.
- Testing report images in private storage are access-controlled through short-term authorization that authenticates the viewer's identity.
- Device identifiers and IP prefixes used for anti-fraud purposes are **one-way hashed with a salt** and are not stored in plain text.

---

### 7. User Rights & Account / Data Deletion Policy

You have the following rights regarding your personal data:
- **Access and correction:** View account information, Credit history, and testing history; update your password (for Email accounts), manage campaigns you created, clear local cache, or sign out of your Telegram account at any time.
- **Request deletion of your account and personal data:** You may request permanent deletion of your account and related personal data at any time by:
  1. Sending a request email to **firstntt90@gmail.com** from your registered email address (or with account verification information) with the subject: *"12 Cross Testers Account Deletion Request"*.
  2. If you only want to request deletion of specific data (for example, report images or campaign content) without deleting your account, please state this clearly in the email.
  3. We will verify your identity and complete processing of the request within **7 business days**.
- **Scope of deleted data and mandatory exceptions:**
  - **Data that will be deleted/unlinked:** Account authentication information, email, display name, avatar, campaigns you own (or moved to closed/deleted status under the applicable process), report images still present in the system, and local session data.
  - **Data that may be retained for a limited period:** Certain minimal records may be retained with restricted access or in anonymized form as required for legal, accounting, and anti-fraud purposes — specifically including Google Play Billing transaction history (for reconciliation/refund processing), hashed device codes for fraud prevention during the automatic cleanup period (maximum 30–90 days), and finalized arbitration dispute records to preserve the integrity of other members' balances.
  - **Telegram note:** Messages you sent to the Telegram community group using your personal Telegram account are managed by **Telegram**; you can delete them yourself directly in the Telegram app or ask a group administrator to hide them from the preview (`/hide_preview`).

---

### 8. Children's Privacy

The App is designed for Android app developers and testers. The App is **not** directed to children under **13 years old** (or the minimum age required by law in your country), and we do not knowingly collect personal data from children. If you are a parent or guardian and discover that a child has provided personal information to us, please contact **firstntt90@gmail.com** so that we can delete the data immediately.

---

### 9. Policy Changes

We may update this Privacy Policy when the App adds new features or to comply with changes to Google Play requirements and applicable law. All changes will be published directly on this page with the latest **"Last updated"** date at the top of the document. Your continued use of the App after the updated policy takes effect means that you have read and accepted those changes.

---

### 10. Contact Information

If you have any questions, feedback, or requests to exercise your rights regarding personal data, please contact:
- **Developer:** NTT Dev Team (NTT Apps)
- **Support & privacy email:** firstntt90@gmail.com
- **App page:** [https://app.netvn.net/en/apps/12-cross-testers](https://app.netvn.net/en/apps/12-cross-testers)
