module.exports = function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({correct:false,message:'Method not allowed'});
  let body = req.body || {};
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  const expected = process.env.CTF_FLAG || 'NxCTF{incident_41773_reopened}';
  const correct = typeof body.flag === 'string' && body.flag.trim() === expected;
  return res.status(200).json({correct, message: correct ? 'CASE CLOSED — flag accepted.' : 'That evidence does not close the case.'});
};
