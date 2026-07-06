# GlassyFire

## One-line Summary

GlassyFire is a React Native optical shop MVP concept with face scan ideas, frame recommendation, inventory catalog, backend payment/recharge flow, Gemini recommendation logic, and Razorpay integration.

## Problem

Optical shop customers may struggle to find suitable frames, compare options, and connect recommendations with inventory and payment flows. A mobile-first app can make frame discovery and purchase/recharge workflows more convenient.

## Solution

GlassyFire explores a mobile optical shop experience where users can browse frames, use a face scan idea for recommendations, receive Gemini-assisted frame suggestions, interact with an inventory catalog, and use backend payment/recharge flows with Razorpay.

## Tech Stack

- React Native
- Node.js
- Express.js
- MongoDB
- Gemini API
- Razorpay

## Main Features

- Mobile optical shop app concept.
- Face scan idea for frame recommendation.
- Frame recommendation flow.
- Inventory catalog.
- Backend payment/recharge logic.
- Gemini-powered recommendation concept.
- Razorpay integration.

## Architecture

GlassyFire is structured as a mobile app with React Native on the frontend and a backend using Node.js, Express.js, and MongoDB. Gemini can support recommendation logic, while Razorpay supports payment/recharge-related flows.

## Inventory Catalog Details

The inventory catalog represents frame availability and frame categories inside the optical shop workflow. It can support categories such as aviator, wayfarer, round, rectangular, and other common frame styles.

The goal of the inventory catalog is to connect recommendations with actual available frame options instead of giving generic AI suggestions.

## Implementation Details

GlassyFire includes both mobile app and backend thinking.

Mobile-side areas:
- Camera screen for face scan workflow
- Lighting adequacy check before scan
- Brightness/overexposure handling
- Inventory catalog screen
- Frame category browsing
- API-based recommendation request
- Payment/recharge screen

Backend-side areas:
- Store/session-style access
- Scan/recommendation processing route
- Inventory/catalog routes
- Recharge/payment order creation
- Razorpay webhook handling
- Scan balance update logic
- Gemini-assisted recommendation response

## My Role

Shreyash worked on the MVP concept, React Native app thinking, recommendation workflow, backend/payment idea, inventory catalog direction, and AI-assisted recommendation positioning.

## Payment / Recharge Flow

GlassyFire includes a backend-driven recharge flow where the frontend selects a scan package and the backend creates a Razorpay order. The backend should remain authoritative for pricing and scan credits. Razorpay webhook confirmation is used to credit scan balance safely.

Important payment concepts used:
- Razorpay order creation
- Backend-controlled amount calculation
- Webhook signature verification
- Duplicate webhook/idempotency protection
- Store scan balance update

## Project Status

GlassyFire should be described as an evolving MVP and learning-focused product prototype. It demonstrates React Native, backend API thinking, payment flow design, inventory catalog planning, and AI recommendation integration.

It should not be described as a fully launched commercial optical shop platform.

## Technical Challenges

- Designing a mobile-first optical shop flow.
- Connecting face scan or image-based input with recommendation logic.
- Structuring catalog and recommendation data.
- Integrating payment/recharge concepts using Razorpay.
- Keeping the project honest as an evolving MVP rather than a finished commercial product.

## React Native Challenges

During GlassyFire development, Shreyash worked through React Native-specific issues such as camera integration, image picker handling, API request flow, screen state, type/import errors, and mobile UI behavior. The project helped him understand that mobile apps require careful handling of device permissions, camera APIs, async state, and backend communication.

## What I Learned

- How React Native can be used for product-style mobile app concepts.
- How AI recommendations can fit into shopping workflows.
- How backend payments and inventory ideas connect to mobile UI.
- How to explain an MVP honestly in interviews.

## Recruiter-Friendly Explanation

GlassyFire is an evolving React Native MVP concept for an optical shop experience. It shows Shreyash's interest in mobile development, AI-assisted recommendations, backend payment flows, inventory features, and real product thinking.

## Interview Answer

GlassyFire is a React Native optical shop MVP concept. The idea is to help users browse frames and get frame recommendations using a face scan or AI-assisted recommendation flow. It also includes backend payment/recharge ideas, inventory catalog thinking, Gemini-powered recommendation logic, and Razorpay integration. I would describe it honestly as an evolving MVP, not a finished commercial product.

## Strong Interview Explanation

GlassyFire is an evolving React Native MVP concept for optical shops. The idea is to help users scan their face or provide visual input, then receive frame recommendations based on face-related measurements, lighting quality, inventory availability, and AI-assisted recommendation logic. The project also includes backend concepts such as inventory catalog management, scan balance, Razorpay recharge flow, and Gemini-powered recommendation output. I describe it honestly as an MVP because the goal was to explore real mobile + backend + AI product workflows, not to claim it is a finished commercial optical platform.

## Good Questions This File Can Answer

- What is GlassyFire?
- Is GlassyFire finished?
- Does Shreyash know React Native?
- How does GlassyFire use Gemini?
- How does GlassyFire use Razorpay?
- What did Shreyash learn from GlassyFire?

## Keywords

GlassyFire, React Native, optical shop, face scan, frame recommendation, inventory catalog, Gemini API, Razorpay, Node.js, Express.js, MongoDB, payment, recharge, mobile MVP, recommendation system concept
