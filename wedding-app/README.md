# 👑 Royal Rajasthani Wedding Invitation App

A full-stack, fully editable, premium Indian Rajasthani wedding invitation web application. Guests select **Team Bride** or **Team Groom** and see personalized event details, RSVP forms, dance interest registration, and more. All content is editable from a secure admin panel — no code changes required.

---

## ✨ Features

### Public Website
- 🎨 Royal Rajasthani design with gold, maroon, ivory, and saffron palette
- 👥 Team Bride / Team Groom selection screen
- ⏳ Live countdown timer to the wedding day
- 🙏 Ganesh blessing / spiritual opening section
- 💕 Couple story and family details section
- 📅 Dynamic event schedule (managed from admin)
- 🖼️ Photo gallery
- ✉️ RSVP form with food preference, accommodation, transport
- 💃 Sangeet dance performance interest form
- 💬 Guest blessings / messages section
- 📞 Side-specific contact information

### Admin Panel (`/admin`)
- 🔐 Secure login with email + password from environment variables
- 💒 Edit all wedding details (names, date, messages, couple story)
- 📅 Add / edit / delete / reorder / show-hide events
- 👁️ Mark events visible for Bride side, Groom side, or Both
- 🖼️ Upload and manage gallery photos
- 👨‍👩‍👧 Edit family details for both sides
- ✉️ View, filter, search, and export RSVP responses as CSV
- 💃 View Sangeet performer list with full details, filter, and CSV export
- 💬 Approve or hide guest messages
- ⚙️ Settings and quick reference

---

## 🗂️ Folder Structure

```
wedding-app/
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.js                # Sample seed data
├── public/
│   └── uploads/               # Uploaded images stored here
├── src/
│   ├── app/
│   │   ├── page.tsx           # Main public wedding page
│   │   ├── layout.tsx         # Root layout with fonts
│   │   ├── admin/
│   │   │   ├── page.tsx       # Admin login page
│   │   │   ├── layout.tsx     # Admin sidebar layout
│   │   │   └── dashboard/
│   │   │       ├── page.tsx         # Dashboard overview
│   │   │       ├── wedding/page.tsx # Edit wedding details
│   │   │       ├── events/page.tsx  # Manage events
│   │   │       ├── gallery/page.tsx # Manage gallery
│   │   │       ├── rsvp/page.tsx    # View RSVP responses
│   │   │       ├── sangeet/page.tsx # Sangeet performers
│   │   │       ├── messages/page.tsx# Guest messages
│   │   │       └── settings/page.tsx# Settings & help
│   │   └── api/
│   │       ├── wedding/route.ts     # Public wedding data
│   │       ├── rsvp/route.ts        # Submit RSVP
│   │       ├── messages/route.ts    # Guest messages
│   │       └── admin/
│   │           ├── login/route.ts
│   │           ├── logout/route.ts
│   │           ├── wedding/route.ts
│   │           ├── events/route.ts
│   │           ├── gallery/route.ts
│   │           ├── rsvp/route.ts
│   │           ├── sangeet/route.ts
│   │           └── messages/route.ts
│   ├── components/
│   │   └── public/
│   │       ├── LoadingScreen.tsx
│   │       ├── FloatingPetals.tsx
│   │       ├── SideSelection.tsx
│   │       ├── HeroSection.tsx
│   │       ├── BlessingsSection.tsx
│   │       ├── CoupleSection.tsx
│   │       ├── EventsSection.tsx
│   │       ├── FamilySection.tsx
│   │       ├── GallerySection.tsx
│   │       ├── RSVPSection.tsx
│   │       ├── MessagesSection.tsx
│   │       └── ContactSection.tsx
│   ├── lib/
│   │   ├── prisma.ts          # Prisma client singleton
│   │   └── auth.ts            # JWT auth utilities
│   └── styles/
│       └── globals.css        # Global CSS with Rajasthani theme
├── .env.example               # Environment variable template
├── next.config.js
├── tailwind.config.js
├── package.json
└── README.md
```

---

## 🚀 How to Run on Replit

### Step 1 — Create a New Replit Project

1. Go to [replit.com](https://replit.com) and click **+ Create Repl**
2. Choose **Import from GitHub** or **Upload files**
3. Upload/copy all project files from this folder

### Step 2 — Set Environment Variables in Replit Secrets

Click the 🔒 **Secrets** tab in Replit and add:

| Key | Value |
|-----|-------|
| `ADMIN_EMAIL` | `admin@yourwedding.com` |
| `ADMIN_PASSWORD` | `your_secure_password` |
| `DATABASE_URL` | `file:./dev.db` |
| `JWT_SECRET` | `some_random_long_string_here` |

> ⚠️ **Important**: Never commit real passwords to code. Always use Replit Secrets.

### Step 3 — Install Dependencies

Open the **Replit Shell** tab and run:

```bash
npm install
```

### Step 4 — Set Up the Database

```bash
npx prisma generate
npx prisma migrate dev --name init
npm run seed
```

### Step 5 — Start the App

```bash
npm run dev
```

### Step 6 — Open the Preview

Click the **Open in new tab** button in Replit's web preview panel.

---

## 🔐 Admin Login

1. Go to `/admin` on your site
2. Enter the `ADMIN_EMAIL` and `ADMIN_PASSWORD` you set in Replit Secrets
3. You'll be redirected to the admin dashboard

---

## ✏️ How to Edit Wedding Details (No Code Required)

1. Login to `/admin`
2. Go to **Wedding Details** in the sidebar
3. Edit:
   - Bride & Groom names
   - Wedding date
   - Welcome messages (main, bride-side, groom-side)
   - Blessing text
   - Couple story
   - Team labels
   - Family details
   - Contact information
4. Click **Save** — changes appear on the public site immediately

---

## 📅 How to Manage Events

1. Go to **Events** in admin sidebar
2. Click **+ Add Event** to create a new event
3. Fill in: title, date, time, venue, address, description, dress code, Google Maps link
4. Set **Visible For**: Both / Bride Side / Groom Side
5. Toggle **visibility** (show/hide) with the 👁️ button
6. Edit or delete events anytime

---

## ✉️ How RSVP Data is Stored

Each RSVP submission saves:
- Guest Side (Bride/Groom — from their team selection)
- Guest name, phone, email
- Number of guests
- Events attending
- Food preference
- Accommodation & transport requirements
- Blessings message
- Dance interest status

**To view RSVPs**: Admin → RSVP Responses
**To export**: Click "Export All", "Bride CSV", or "Groom CSV"

---

## 💃 How Sangeet Performance Data is Stored

When a guest selects "Yes" or "Maybe" for Sangeet dancing, an additional record is saved with:
- Guest side
- Performer name, number of performers
- Song preference
- Dance style
- Group name
- Preferred duration
- Notes

**To view performers**: Admin → Sangeet Performers
**To filter**: Use the side (Bride/Groom) and status (Yes/Maybe) filter buttons
**To export**: Click the CSV export buttons

---

## 📥 CSV Export

Both RSVP and Sangeet performer data can be exported as CSV:
- Export all guests
- Export only Team Bride guests
- Export only Team Groom guests

Exports are triggered from the admin panel with one click.

---

## 🌐 How to Publish / Deploy on Replit

1. Make sure everything works in the preview window
2. Go to the **Deployments** tab in your Replit project
3. Choose **Autoscale** deployment
4. Click **Deploy**
5. Replit will provide you a public URL like `your-project.replit.app`

> ⚠️ For production deployment, make sure to run `npx prisma migrate deploy` (not `migrate dev`)

---

## 🛠️ Troubleshooting

### Prisma setup errors
```bash
npx prisma generate
npx prisma migrate dev --name init
```
If you get a migration error, delete `prisma/dev.db` and retry.

### Missing environment variables
Make sure `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `DATABASE_URL`, and `JWT_SECRET` are set in Replit Secrets (not `.env` file, as Replit uses Secrets tab).

### SQLite database not created
Run `npx prisma migrate dev --name init` in Shell. This creates `dev.db` automatically.

### Image upload issues
The app saves images to `public/uploads/`. Replit allows file writes in the project directory. If uploads fail, check folder permissions:
```bash
mkdir -p public/uploads
chmod 755 public/uploads
```

### Port or preview issues
Next.js runs on port 3000 by default. Replit should detect this automatically. If not, set the run command to:
```bash
npm run dev -- --port 3000
```

### Admin login not working
- Check that `ADMIN_EMAIL` and `ADMIN_PASSWORD` are set correctly in Replit Secrets
- Make sure `JWT_SECRET` is set
- Try clearing browser cookies and logging in again

---

## 🎨 Customization

All design colors are defined in:
- `tailwind.config.js` — color palette (maroon, gold, saffron, royal)
- `src/styles/globals.css` — CSS variables and decorative classes

All wedding content is editable from the admin panel. No code changes needed.

---

## 📦 Tech Stack

| Component | Technology |
|-----------|-----------|
| Framework | Next.js 14 (App Router) |
| Frontend | React 18 |
| Styling | Tailwind CSS |
| Database | SQLite via Prisma ORM |
| Authentication | JWT (stored in HttpOnly cookies) |
| Image Upload | Multipart form → local filesystem |
| CSV Export | Server-side streaming response |
| Fonts | Playfair Display, Cormorant Garamond, EB Garamond, Noto Serif Devanagari |

---

## 💕 Built with Love

This wedding invitation app is built with care, creativity, and the royal spirit of Rajasthani weddings. May this celebration be as grand and beautiful as the love it honors.

**ॐ श्री गणेशाय नमः 🙏**
