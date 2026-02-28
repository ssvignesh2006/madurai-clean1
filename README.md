# Madurai Clean City Application

Welcome to the Madurai Clean City Application! This platform connects citizens with the Madurai Corporation and NGO volunteers to report, track, and resolve cleanliness issues, contributing to making Madurai the cleanest city in India.

## Tech Stack

- **Frontend:** Next.js (React), Tailwind CSS, Framer Motion, React-Leaflet
- **Backend:** Node.js, Next.js API Routes
- **Database:** PostgreSQL (with Prisma ORM)
- **External Services:** Cloudinary/AWS S3 (Image Uploads), Leaflet (Geolocation)

## Folder Structure

Here is the modular structure designed for this application:

```text
geminimadurai/
├── prisma/
│   └── schema.prisma          # Database schema and models
├── public/                    # Static assets (images, icons)
├── src/
│   ├── app/                   # Next.js App Router (Pages & API routes)
│   │   ├── api/
│   │   │   ├── reports/
│   │   │   │   └── route.ts   # API endpoint for submitting issues
│   │   ├── heatmap/
│   │   │   └── page.tsx       # Interactive map page
│   │   ├── globals.css        # Global Tailwind styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Landing page
│   ├── components/            # Reusable React components
│   │   ├── InteractiveHeatmap.tsx
│   │   └── ReportIssueForm.tsx
│   ├── lib/                   # Utility functions and database client
│   │   └── prisma.ts          # Prisma client instantiation
│   └── types/                 # TypeScript interfaces/types
├── .env                       # Environment variables (Database URL, API Keys)
├── next.config.js             # Next.js configuration
├── package.json               # Dependencies and scripts
├── tailwind.config.ts         # Tailwind CSS configuration
└── tsconfig.json              # TypeScript configuration
```

## Getting Started

1. **Clone the repository.**
2. **Install dependencies:** `npm install`
3. **Set up Environment Variables:** Create a `.env` file with your `DATABASE_URL` (PostgreSQL) and any API keys (e.g., Cloudinary).
4. **Database Setup:** 
   - Run `npx prisma generate`
   - Run `npx prisma db push`
5. **Run the Development Server:** `npm run dev`
6. Open [http://localhost:3000](http://localhost:3000) in your browser.
