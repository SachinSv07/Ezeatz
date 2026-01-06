import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Determine dist path - support both root repo and frontend-only deployments
let distPath = join(__dirname, 'dist');
if (!fs.existsSync(distPath)) {
  distPath = join(__dirname, '..', 'frontend', 'dist');
}
if (!fs.existsSync(distPath)) {
  distPath = join(process.cwd(), 'dist');
}

console.log(`📂 Serving static files from: ${distPath}`);

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from dist
app.use(express.static(distPath));

// SPA fallback: send index.html for all non-API routes
app.get('*', (req, res) => {
  const indexPath = join(distPath, 'index.html');
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.status(404).send(`❌ index.html not found at ${indexPath}`);
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Frontend running on http://0.0.0.0:${PORT}`);
});
