// GitHub Pages serves 404.html for unknown paths – copy the app shell so deep links
// like /aka-podcast/episodes/xyz load the React app, and disable Jekyll processing.
import { copyFileSync, writeFileSync } from "node:fs";
copyFileSync("dist/index.html", "dist/404.html");
writeFileSync("dist/.nojekyll", "");
console.log("postbuild: 404.html + .nojekyll written");
