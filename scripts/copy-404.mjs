// GitHub Pages serves 404.html for unknown paths. Reusing the app shell means a mistyped sub-URL still shows the site.
import { copyFileSync } from "node:fs";
copyFileSync("dist/index.html", "dist/404.html");
console.log("copied dist/index.html -> dist/404.html");
