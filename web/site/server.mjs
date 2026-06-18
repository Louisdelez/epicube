import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const DIR = path.dirname(new URL(import.meta.url).pathname);
const PORT = process.env.PORT || 8101;
const MIME = { ".png": "image/png", ".svg": "image/svg+xml", ".css": "text/css", ".js": "text/javascript", ".ico": "image/x-icon" };

http.createServer((req, res) => {
  const url = (req.url || "/").split("?")[0];
  // Favicon.
  if (url === "/favicon.svg") {
    const file = path.join(DIR, "favicon.svg");
    if (fs.existsSync(file)) {
      res.setHeader("Content-Type", "image/svg+xml");
      res.setHeader("Cache-Control", "public, max-age=86400");
      return res.end(fs.readFileSync(file));
    }
    res.statusCode = 404;
    return res.end("not found");
  }
  // Modpack download (forced attachment).
  if (url === "/Epicube.mrpack") {
    const file = path.join(DIR, "Epicube.mrpack");
    if (fs.existsSync(file)) {
      res.setHeader("Content-Type", "application/x-modrinth-modpack+zip");
      res.setHeader("Content-Disposition", 'attachment; filename="Epicube.mrpack"');
      res.setHeader("Cache-Control", "no-cache");
      return res.end(fs.readFileSync(file));
    }
    res.statusCode = 404;
    return res.end("not found");
  }
  // Mod jar downloads (forced attachment) from /mods/.
  if (url.startsWith("/mods/")) {
    const file = path.join(DIR, path.normalize(url).replace(/^(\.\.[/\\])+/, ""));
    if (file.startsWith(path.join(DIR, "mods")) && fs.existsSync(file)) {
      res.setHeader("Content-Type", "application/java-archive");
      res.setHeader("Content-Disposition", 'attachment; filename="' + path.basename(file) + '"');
      res.setHeader("Cache-Control", "no-cache");
      return res.end(fs.readFileSync(file));
    }
    res.statusCode = 404;
    return res.end("not found");
  }
  // Serve texture assets from /tex/ only; everything else → index.html (SPA routing).
  if (url.startsWith("/tex/")) {
    const file = path.join(DIR, path.normalize(url).replace(/^(\.\.[/\\])+/, ""));
    if (file.startsWith(path.join(DIR, "tex")) && fs.existsSync(file)) {
      res.setHeader("Content-Type", MIME[path.extname(file)] || "application/octet-stream");
      res.setHeader("Cache-Control", "public, max-age=86400");
      return res.end(fs.readFileSync(file));
    }
    res.statusCode = 404;
    return res.end("not found");
  }
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache");
  res.end(fs.readFileSync(path.join(DIR, "index.html")));
}).listen(PORT, "0.0.0.0", () => console.log("Epicube site on :" + PORT));
