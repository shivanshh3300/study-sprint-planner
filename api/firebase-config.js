'use strict';

// Delivers Firebase's browser configuration from Vercel environment variables.
// Firebase Web API keys are browser-visible by design; restrict this key by
// HTTP referrer and allowed APIs in Google Cloud/Firebase settings.
module.exports = function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).send('/* Method not allowed */');
  }

  const config = {
    apiKey: process.env.FIREBASE_API_KEY || '',
    authDomain: process.env.FIREBASE_AUTH_DOMAIN || '',
    projectId: process.env.FIREBASE_PROJECT_ID || '',
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET || '',
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || '',
    appId: process.env.FIREBASE_APP_ID || ''
  };
  const ready = Object.values(config).every(Boolean);
  const safeConfig = JSON.stringify(ready ? config : null).replace(/</g, '\\u003c');
  if (!ready) res.statusCode = 200;
  return res.send(`window.MY_STUDY_OS_FIREBASE_CONFIG = ${safeConfig};\n`);
};
