# Saikat Mishra - Professional Portfolio Website

A modern, responsive, and data-driven portfolio website designed for **Saikat Mishra** based on his Europass CV and verified academic & professional credentials.

---

## 🌟 Highlights of the Design

- **Professional Positioning:** Emphasizes Saikat's background as a Bachelor of Business Administration (BBA) student at Vijaya College, Bangalore, combined with 4+ years of real-world operational execution in his family enterprise (**Govardhan Catering**).
- **Verified Credentials Showcase:**
  - **Coursera Project Network:** *Business Analysis & Process Management* (Authorized by Coursera, Instructor Mahi Ismail)
  - **Rutgers, The State University of New Jersey:** *Supply Chain Logistics* (Instructor Dr. Rudolf Leuschner)
  - **Udemy Masterclass (22.5 Hours):** *Microsoft Excel - Excel from Beginner to Advanced* (Instructor Kyle Pew)
- **Interactive Verification Modal:** Users can inspect curriculum details, verified IDs, online verification URLs, and open/download the original certificate PDFs stored locally in `assets/docs/`.
- **Leadership & Honours:** Highlights his award as **"Best Management Core Committee Member"** (Vijaya College Fest, Sep 2025) and leadership coordinating **500+ attendees**, along with active **NSS** community initiatives.
- **Multilingual Radar:** Clear presentation of mother tongues (Bengali & Kannada) and CEFR-assessed fluency in English and Hindi.
- **High-Altitude & Endurance Dimension:** Highlights his mountaineering aspirations, long-distance motorcycling, and state-level athletic background.
- **Contact & Instant Reachout:** One-click WhatsApp action (`https://wa.me/917406979016`), direct email dispatch, phone dialer, and an interactive message drafter.
- **Modern Tech Stack:** Vanilla HTML5, Tailwind CSS, Lucide icons, glassmorphism UI, light/dark mode with local storage persistence, responsive for mobile, tablet, and desktop.

---

## 📁 Project Structure

```
saikat-mishra-portfolio/
│
├── index.html                   # Main single-page portfolio application
├── styles.css                   # Custom typography, glassmorphism, animations & print styles
├── script.js                    # Theme switcher, modals, contact handler & Lucide initialization
│
└── assets/
    └── docs/                    # Stored copies of verified documents
        ├── saikat-mishra-cv.pdf
        ├── cert-business-analysis.pdf
        ├── cert-supply-chain.pdf
        └── cert-excel-advanced.pdf
```

---

## 🚀 How to Run or Preview

1. Open `index.html` directly in any modern browser (Chrome, Edge, Safari, Firefox).
2. Alternatively, serve with any local HTTP server:
   ```bash
   # Using Python
   python -m http.server 8000

   # Using Node.js npx
   npx serve .
   ```
3. Open `http://localhost:8000` in your browser.
