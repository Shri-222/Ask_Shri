# Rapify

## One-line Summary

Rapify is a Spotify analytics dashboard that helps users view their listening insights through Spotify OAuth, backend REST APIs, token handling, and a React dashboard.

## Problem

Spotify users often want a clearer dashboard for their listening habits, including top tracks, top artists, and recently played music. Building this requires secure OAuth handling, API calls, token management, backend routes, and a usable frontend dashboard.

## Solution

Rapify connects to the Spotify API through OAuth and displays user listening data in a custom dashboard. The backend handles API communication and token-related flows, while the frontend presents top tracks, artists, and recent listening history.

## Implementation Details

Rapify uses Spotify OAuth to authenticate users and access their Spotify listening data. The frontend starts the login flow, while the backend handles Spotify API communication and token-related logic.

Main backend responsibilities:
- Start Spotify OAuth login flow
- Handle Spotify callback
- Exchange authorization code for access token and refresh token
- Fetch user profile data
- Fetch top tracks
- Fetch top artists
- Fetch recently played tracks
- Handle token refresh when needed

Main frontend responsibilities:
- Show login state
- Render user dashboard
- Display top tracks
- Display top artists
- Display recently played tracks
- Handle loading and error states

## Tech Stack

- React.js
- Tailwind CSS
- Node.js
- Express.js
- MongoDB
- Spotify API

## Main Features

- Spotify OAuth login.
- Backend REST API routes.
- Token handling for Spotify API access.
- Top tracks display.
- Top artists display.
- Recently played tracks display.
- Frontend analytics dashboard.
- Frontend live link and backend link can be added later when available.

## Architecture

Rapify uses a React/Tailwind frontend and a Node.js/Express backend. The frontend starts the Spotify login flow and renders the dashboard. The backend communicates with Spotify APIs and manages token-related API requests. MongoDB can support user/session-related storage if configured in the project.

## API Routes / Backend Flow

Important backend routes can include:
- /auth/login
- /auth/callback
- /auth/refresh
- /auth/logout
- /api/me
- /api/top-tracks
- /api/top-artists
- /api/recently-played

These routes help separate Spotify API communication from frontend UI logic.

## My Role

Shreyash worked on the full-stack project structure, Spotify API integration flow, backend REST APIs, token handling, and frontend dashboard presentation.

## Technical Challenges

- Understanding Spotify OAuth flow.
- Handling access tokens and API authorization.
- Designing backend routes for third-party API communication.
- Mapping Spotify response data into frontend dashboard components.
- Keeping frontend and backend responsibilities separated.

## What I Learned

- How OAuth login flows work in a real API integration.
- How backend APIs can protect and organize third-party API requests.
- How to display external API data in a user-friendly dashboard.
- How token-based integrations differ from simple public API calls.

## Recruiter-Friendly Explanation

Rapify is a music analytics dashboard built around the Spotify API. It shows Shreyash's ability to work with OAuth, backend routes, API tokens, React dashboards, and third-party API data.

## Interview Answer

Rapify is a Spotify analytics dashboard where users can connect their Spotify account and view listening data such as top tracks, top artists, and recently played music. The project helped me understand OAuth login, token handling, backend REST APIs, and frontend dashboard development using React and Tailwind.

## Strong Interview Explanation

Rapify helped me understand real OAuth-based API integration. Unlike a simple public API, Spotify requires users to authorize access. The backend handles the OAuth callback, token exchange, and Spotify API requests, while the frontend focuses on presenting the analytics dashboard. This project improved my understanding of authentication flow, access tokens, refresh tokens, API response mapping, and frontend/backend separation.

## Good Questions This File Can Answer

- What is Rapify?
- How does Rapify use Spotify?
- What is the tech stack of Rapify?
- What did Shreyash learn from Rapify?
- Does Shreyash know OAuth?
- Does Shreyash know third-party API integration?

## Keywords

Rapify, Spotify, Spotify API, OAuth, React.js, Tailwind CSS, Node.js, Express.js, MongoDB, REST API, token handling, top tracks, top artists, recently played, music analytics dashboard
