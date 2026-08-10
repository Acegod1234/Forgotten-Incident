# Website deployment

## Railway

Deploy this `site/` directory as a Node service. Railway will run `npm start` (`railway-server.js`); set `CTF_FLAG` if desired. No database is required.

## Vercel

Deploy the same directory as a Vercel project. `api/submit.js` handles flag validation and `api/portal.js` serves the bounded portal. Set `CTF_FLAG` in Project Settings > Environment Variables.

The public UI never contains the expected flag in its HTML or JavaScript. The portal evidence includes the final artifact, as intended for the challenge.
