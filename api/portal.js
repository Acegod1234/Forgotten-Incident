const fs = require('fs');
const path = require('path');
module.exports = function handler(req, res) {
  const raw = typeof req.query?.path === 'string' ? decodeURIComponent(req.query.path) : '';
  const rel = path.posix.normalize(raw).replace(/^\/+/, '');
  const root = path.join(process.cwd(), 'portal-evidence');
  const target = path.resolve(root, rel);
  if (target !== root && !target.startsWith(root + path.sep)) return res.status(403).send('outside evidence root');
  if (!fs.existsSync(target) || !fs.statSync(target).isFile()) return res.status(404).send('not found');
  return res.status(200).send(fs.readFileSync(target, 'utf8'));
};
