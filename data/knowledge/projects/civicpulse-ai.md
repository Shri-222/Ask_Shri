# CivicPulse AI

## One-line Summary

CivicPulse AI is an AI-powered civic issue reporting platform that helps citizens report local problems using images, exact location, Gemini analysis, community verification, and repair verification.

## Problem

Citizens often see civic issues such as potholes, garbage, broken streetlights, water leakage, and unsafe public conditions, but reporting them is usually slow, unclear, and disconnected from community evidence.

Traditional complaint systems can miss important context such as severity, urgency, exact location, duplicate reports, and whether a repair actually happened.

## Solution

CivicPulse AI lets users upload an issue image, select the exact location on a map, and generate structured civic analysis using Gemini. The platform can create a complaint preview and AI witness-style report with fields such as category, severity, urgency, department, risk summary, and suggested next steps.

It also supports community map visibility, duplicate nearby issue detection, community verification, civic health scoring, and repair verification using before/after images.

## Tech Stack

- Next.js
- TypeScript
- Firebase Firestore
- Gemini API
- Leaflet
- OpenStreetMap
- Tailwind CSS
- Vercel

## Main Features

- Image upload for civic issue reporting.
- Exact map location selection.
- Gemini analysis of issue category, severity, urgency, department, and risk summary.
- AI witness report generation.
- Complaint preview before submission.
- Firestore-based issue storage.
- Community issue map.
- Civic health score.
- Duplicate nearby issue detection.
- Community verification.
- Repair verification using before/after images.
- Lazy-loaded Leaflet/map and PDF-related modules for performance.

## Architecture

The app uses Next.js for the web application, TypeScript for safer implementation, Firebase Firestore for issue data, Gemini API for AI analysis, Leaflet/OpenStreetMap for location-based map UI, and Vercel for deployment.

A typical flow is:

1. User uploads an image and selects location.
2. Frontend sends relevant issue context for Gemini analysis.
3. Gemini returns structured fields such as category, severity, urgency, department, and summary.
4. User previews the complaint/witness report.
5. Issue data is stored in Firestore.
6. Existing reports are shown on a community map.
7. Duplicate detection checks nearby issue patterns.
8. Community and repair verification improve trust in issue status.

## Feature Details

### Gemini AI Analysis
Gemini is used to analyze the uploaded civic issue image and generate structured report fields. The expected output includes issue category, severity, urgency, responsible department, risk summary, and suggested next steps. The goal is not just to describe the image, but to convert it into useful civic-reporting information.

### Duplicate Nearby Issue Detection
The app checks whether a similar unresolved issue already exists near the selected location. This helps reduce repeated reports for the same pothole, garbage spot, streetlight, or leakage issue. The duplicate check considers issue category and nearby location distance.

### Community Verification
Community verification allows other users to confirm whether an issue is still present, already fixed, or needs attention. This adds trust beyond a single report.

### Civic Health Score
The civic health score gives a simple area-level indication of unresolved civic issues. Critical and high-severity unresolved issues reduce the score more, while resolved and community-verified repairs improve the score.

### Repair Verification
Repair verification compares before and after evidence. A user can upload an after-repair image, and the system helps verify whether the issue appears resolved or still needs review.

## My Role

Shreyash worked on the product concept, UI flow, AI-assisted report generation, map-based reporting, Firestore issue model, duplicate nearby issue behavior, community verification logic, repair verification workflow, and performance/deployment improvements.

## Technical Challenges

- Gemini quota limitations during development and testing.
- Cloud Run billing block that affected deployment direction.
- Vercel bundle optimization.
- Lazy loading heavy modules such as Leaflet and PDF-related code.
- Designing Firebase Firestore data structures for reports, verification, duplicate handling, and repair evidence.
- Balancing AI-generated output with predictable structured fields.

## What I Learned

- How to combine AI analysis with a real user workflow.
- How to use image input and location context for structured civic issue reports.
- How to model Firestore data for issue reporting and verification.
- How to optimize map-heavy applications by lazy loading large browser-only modules.
- How deployment constraints can affect architecture and hosting decisions.

## Hackathon Context

CivicPulse AI was built during the Vibe2Ship hackathon by Coding Ninjas in collaboration with Google for Developers. The project was developed under hackathon constraints, which required fast product decisions, quick prototyping, and practical tradeoffs.

During development, Shreyash had to handle Gemini quota limitations, Google Cloud Run billing restrictions, Vercel deployment, frontend bundle performance, and browser-only map/PDF module loading. These challenges made the project more realistic because the focus was not only on building features but also on shipping a working product.

## Links

Live Demo: https://civicplusai-cb.vercel.app/
GitHub Repository: https://github.com/Shri-222/CivicPlusAI
Demo Video: https://drive.google.com/file/d/1GtoUoNmGM2rAcEoWD8Pib34y3a95V9gR/view?usp=sharing
LinkedIn Post: https://www.linkedin.com/posts/shreyash-chougale_vibe2ship-vibe2ship-ai-share-7477988807720562690-3oM2/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFB8OMMB5OUVKYN20sPw7M_fVK1K5ZTlWqY

## Recruiter-Friendly Explanation

CivicPulse AI is a practical civic-tech project where users report local civic issues with images and location. Gemini helps classify the issue and generate a structured complaint summary, while the app stores reports in Firebase and displays them on a community map. It shows Shreyash's ability to combine frontend, AI APIs, maps, Firebase, and product thinking into one working MVP.

## Interview Answer

CivicPulse AI is my strongest project because it combines several real-world engineering problems. I built an AI-assisted civic issue reporting flow where a user uploads an image, selects an exact map location, and Gemini returns structured analysis such as category, severity, urgency, department, and risk summary. The issue is stored in Firestore and displayed on a community map. I also worked on duplicate nearby issue detection, community verification, repair verification with before/after images, and performance improvements such as lazy loading Leaflet and PDF-related modules.

## Good Questions This File Can Answer

- What is CivicPulse AI?
- What problem does CivicPulse AI solve?
- What technologies were used in CivicPulse AI?
- How does Gemini work in CivicPulse AI?
- How does duplicate nearby issue detection work?
- What is community verification?
- What is repair verification?
- What challenges did Shreyash face in CivicPulse AI?
- Why is CivicPulse AI a strong portfolio project?

## Keywords

CivicPulse AI, Vibe2Ship, hackathon, civic reporting, civic-tech, Gemini API, Next.js, TypeScript, Firebase, Firestore, Leaflet, OpenStreetMap, Tailwind CSS, Vercel, image upload, exact location, AI witness report, complaint preview, duplicate detection, community verification, repair verification, health score, before after images
