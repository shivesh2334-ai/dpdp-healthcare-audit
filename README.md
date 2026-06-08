# 🛡️ DPDP Healthcare Compliance Auditor

**A full-stack compliance monitoring and auditing platform for healthcare organizations under India's Digital Personal Data Protection (DPDP) Act 2023 & Rules 2025.**

Built by [EMC Digitals](https://www.emcdigitals.com) — a clinician-led healthcare AI company.

---

## 🎯 What This App Does

This application provides an **interactive, scored compliance audit** for healthcare platforms across **7 critical DPDP domains**:

| Section | DPDP Reference |
|---|---|
| 🗺️ Mapping Data Flows | Section 4, 8(3), Rule 7 |
| 🎯 Defining Data Usage Purposes | Section 5, 6, 7 |
| 🔐 Strengthening Security Practices | Section 8(5), Rule 6 |
| 🔗 Reviewing Third-Party Integrations | Section 8(2), 9 |
| 📋 Structuring Contracts | Section 8(2), 9 |
| 📁 Documenting Processes | Section 8(3), Rule 7, 15 |
| ✅ Preparing for Audits | Section 8(4), Rule 13 |

For each domain, the app provides:
- **Actionable checklist questions** with DPDP clause references
- **Weighted scoring system** (Critical = 3x, Important = 2x, Standard = 1x)
- **4-tier status tracking** (Not Started / Partial / Implemented / Verified)
- **Gap identification** with specific gaps and remediation actions
- **Certification roadmap** with authorities and timelines
- **Radar visualization** of overall compliance posture

---

## 🏛️ Regulatory Framework

| Authority | Role |
|---|---|
| Data Protection Board of India | Primary enforcement body |
| MeitY | Rule-making, SDF designation, Consent Manager registry |
| CERT-In | Cybersecurity oversight & VAPT |
| FDPPI | DPO certification & organizational assessments |
| NHA / ABDM | Digital health governance |
| ISO Bodies (BSI, TÜV) | ISO 27001/27701 certification |

**Full compliance deadline: May 13, 2027**

---

## 🚀 Deploy to Vercel

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/dpdp-healthcare-audit)

### Manual Deployment

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/dpdp-healthcare-audit.git
cd dpdp-healthcare-audit

# Install dependencies
npm install

# Run locally
npm run dev

# Deploy to Vercel
npx vercel --prod
```

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts (Radar chart)
- **Storage**: localStorage (client-side, no backend needed)
- **Deployment**: Vercel (Mumbai region `bom1`)

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Main dashboard
│   └── globals.css         # Global styles
├── components/
│   └── audit/
│       ├── DashboardHeader.tsx
│       ├── OverallScore.tsx
│       ├── SectionCard.tsx
│       ├── AuditModal.tsx
│       ├── GapReport.tsx
│       └── CertificationRoadmap.tsx
└── data/
    └── auditSections.ts    # All 7 sections, questions, scoring
```

---

## 📊 Scoring System

| Status | Score | Meaning |
|---|---|---|
| Not Started | 0/10 | No action taken |
| Partial | 4/10 | Some steps initiated |
| Implemented | 7/10 | Fully deployed, not yet independently verified |
| Verified | 10/10 | Independently audited and confirmed |

**Section scores are weighted** — Critical questions (weight 3) count 3× more than standard questions (weight 1).

**Compliance levels:**
- 🟢 **85–100%** → Compliant
- 🟡 **65–84%** → Adequate
- 🟣 **40–64%** → Developing
- 🔴 **0–39%** → Critical

---

## ⚖️ DPDP Penalty Reference

| Violation | Maximum Penalty |
|---|---|
| Failure to implement security safeguards | ₹250 Crore |
| Failure to notify data breach | ₹200 Crore |
| Failure to comply with DPB directions | ₹150 Crore |
| Failure to comply re: children's data | ₹200 Crore |

---

## 🏥 Designed For

- Multi-speciality hospitals
- Telemedicine platforms
- EMR/EHR software providers
- Healthcare SaaS companies
- Clinical research organizations
- ABDM HIP/HIU operators

---

## 📧 Contact

**Dr. Shivesh Kumar, MD** | Consultant Cardiologist & Founder, EMC Digitals  
📧 drshivesh@gmail.com | 🌐 [emcdigitals.com](https://www.emcdigitals.com)

---

*This tool is for compliance readiness assessment and does not constitute legal advice. Engage a qualified Data Protection Officer and legal counsel for formal compliance certification.*
