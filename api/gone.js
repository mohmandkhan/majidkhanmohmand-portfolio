// Retired work routes: permanently gone, noindex. Neutral body, no names.
export default function handler(req, res) {
  res.setHeader('X-Robots-Tag', 'noindex');
  res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.status(410).send('Gone\n');
}
