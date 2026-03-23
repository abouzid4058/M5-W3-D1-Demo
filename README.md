# m5-w3-d1-exercise

## Module 5 - Week 3 - Day 1: OAuth with GitHub API

This project demonstrates OAuth 2.0 flows using the `react-simple-oauth2` library, integrated with the GitHub API.

---

## OAuth Flows Demonstrated

### 1. Authorization Code Grant (`AuthorizationCodeExample.js`)
- Uses `settings-code.js` for configuration
- Exchanges an authorization `code` via a backend server (`/github/token`) for an access token
- More secure — client secret stays on the server

### 2. Implicit Grant (`ImplicitGrantExample.js`)
- Uses `settings-implicit.js` for configuration
- Returns an `access_token` directly in the URL hash (no server needed)
- Simpler but less secure

---

## Setup Instructions

### Step 1: Register a GitHub OAuth App

1. Go to https://github.com/settings/developers
2. Click **"New OAuth App"**
3. Fill in the form:
   - **Application name:** `m5-w3-d1-demo`
   - **Homepage URL:** `http://localhost:1234/`
   - **Authorization callback URL:** `http://localhost:1234/`
4. Click **Register application** and copy your **Client ID**

### Step 2: Configure Settings Files

In `example/client/src/settings-code.js` and `settings-implicit.js`, replace `YOUR_GITHUB_CLIENT_ID` with your actual Client ID.

### Step 3: Install and Run the Client

```bash
cd example/client
npm install
npm start
```

Visit http://localhost:1234/

### Step 4: (Auth Code flow only) Run the Server

```bash
cd example/server
npm install
# Copy .env.sample to .env and add your GitHub Client ID and Secret
npm start
```

---

## GitHub OAuth Authorization URL

```
https://github.com/login/oauth/authorize
```

Reference: https://docs.github.com/en/developers/apps/authorizing-oauth-apps
