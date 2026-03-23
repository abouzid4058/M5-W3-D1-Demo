// Settings for Authorization Code Grant flow
// Ideally you should take these vars from process.env.REACT_APP_*
// and define them in e.g. .env.local (if you're using Create React App)

// Authorization screen base URL for GitHub OAuth
// Reference: https://docs.github.com/en/developers/apps/authorizing-oauth-apps
export const authorizationUrl = 'https://github.com/login/oauth/authorize';

// To get a client ID, create a GitHub OAuth App at:
// https://github.com/settings/developers
// Replace the value below with your actual GitHub OAuth App Client ID
export const clientId = 'Ov23licfDCnx9wgBDG5C';

// You get to configure this in your OAuth settings
// Must match the Authorization callback URL set in your GitHub OAuth App
export const redirectUri = 'http://localhost:1234/';

// Authorization code flow only: base URL for your Express server
// The one provided below is that of the sample Express server provided
export const serverUrl = 'http://localhost:5000';
