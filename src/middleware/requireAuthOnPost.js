const verifyToken = require('./auth');

const whitelist = [
  { method: 'POST', path: /^\/api\/auth\/login$/ }
];

function isWhitelisted(req) {
  const path = req.originalUrl || req.path || '';
  return whitelist.some((w) => w.method === req.method && w.path.test(path));
}

function requireAuthOnPost(req, res, next) {
  if (req.method === 'POST') {
    if (isWhitelisted(req)) return next();
    return verifyToken(req, res, next);
  }
  next();
}

module.exports = requireAuthOnPost;

