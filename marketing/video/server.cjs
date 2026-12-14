// Local-only helper for the video builder: serves the project files and saves
// the recorded video to marketing/video/out/. Usage: node marketing/video/server.cjs .
const http = require("http");
const fs = require("fs");
const path = require("path");

const root = path.resolve(process.argv[2] || ".");
const outDir = path.join(root, "marketing", "video", "out");
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".webp": "image/webp",
  ".png": "image/png", ".wav": "audio/wav", ".mp4": "video/mp4", ".webm": "video/webm",
};

http
  .createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");

    if (req.method === "POST" && url.pathname === "/save") {
      const name = path.basename(url.searchParams.get("name") || "video.bin");
      fs.mkdirSync(outDir, { recursive: true });
      const file = fs.createWriteStream(path.join(outDir, name));
      req.pipe(file);
      file.on("finish", () => res.end(`saved ${name}`));
      return;
    }

    let file = url.pathname === "/" ? path.join(root, "marketing", "video", "index.html")
      : path.normalize(path.join(root, decodeURIComponent(url.pathname)));
    if (!file.startsWith(root)) { res.statusCode = 403; return res.end(); }
    fs.stat(file, (err, st) => {
      if (err || !st.isFile()) { res.statusCode = 404; return res.end("not found"); }
      res.setHeader("Content-Type", types[path.extname(file)] || "application/octet-stream");
      res.setHeader("Cache-Control", "no-store");
      res.setHeader("Accept-Ranges", "bytes");
      const m = /bytes=(\d*)-(\d*)/.exec(req.headers.range || "");
      if (m) { // byte ranges, so the browser can seek inside the video
        const startByte = m[1] ? +m[1] : st.size - +m[2];
        const endByte = m[1] && m[2] ? +m[2] : st.size - 1;
        res.statusCode = 206;
        res.setHeader("Content-Range", `bytes ${startByte}-${endByte}/${st.size}`);
        res.setHeader("Content-Length", endByte - startByte + 1);
        return fs.createReadStream(file, { start: startByte, end: endByte }).pipe(res);
      }
      res.setHeader("Content-Length", st.size);
      fs.createReadStream(file).pipe(res);
    });
  })
  .listen(5199, "127.0.0.1", () => console.log("video builder on http://localhost:5199"));
