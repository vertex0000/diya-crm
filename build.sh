#!/bin/sh
# Minified files banata hai (website inhi ko load karti hai). app.js / style.css badalne ke baad chalao.
npx --yes esbuild app.js --minify --target=es2019 --outfile=app.min.js
npx --yes esbuild style.css --minify --outfile=style.min.css
npx --yes esbuild demo.js --minify --target=es2019 --outfile=demo.min.js
