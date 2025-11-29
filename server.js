import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = parseInt(process.env.PORT) || 8080;

// Serve static files from the build directory
const distPath = path.join(__dirname, 'dist');

if (fs.existsSync(distPath)) {
  console.log("Serving static files from:", distPath);
  app.use(express.static(distPath));
} else {
  console.error("CRITICAL ERROR: 'dist' folder not found. The build may have failed.");
}

// Handle React routing, return all requests to index.html
app.get('*', (req, res) => {
  const indexPath = path.join(distPath, 'index.html');
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    console.error("Request failed: index.html not found in dist folder.");
    res.status(500).send('Application build artifact missing. Check deployment logs.');
  }
});

// Cloud Run requires listening on 0.0.0.0
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});