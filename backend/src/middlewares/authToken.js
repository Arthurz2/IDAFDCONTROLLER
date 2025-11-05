import dotenv from 'dotenv';
dotenv.config();

export function verifyToken(req, res, next) {
  const token = req.headers['x-api-key'];

  if (!token) {
    return res.status(401).json({ error: 'Token ausente.' });
  }

  if (token !== process.env.API_SECRET_TOKEN) {
    return res.status(403).json({ error: 'Token inválido.' });
  }

  next(); // autorizado
}