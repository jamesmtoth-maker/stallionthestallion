export const msalConfig = {
  auth: {
    clientId: 'YOUR_CLIENT_ID',       // Azure App Registration → Application (client) ID
    authority: 'https://login.microsoftonline.com/YOUR_TENANT_ID', // or 'common' for multi-tenant
    redirectUri: window.location.origin,
  },
  cache: {
    cacheLocation: 'sessionStorage',
    storeAuthStateInCookie: false,
  },
}

export const loginRequest = {
  scopes: ['User.Read'],
}
