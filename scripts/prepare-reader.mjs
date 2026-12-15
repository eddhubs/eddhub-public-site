// Serve the OCR worker, engine and English model from this origin. None of
// them are downloaded by visitors until a scan is requested.
import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
const root = "public/reader";
mkdirSync(root, { recursive: true });
for (const [from, to] of [
  ["tesseract.js/dist/worker.min.js", "worker.min.js"],
  ["tesseract.js-core/tesseract-core-lstm.wasm.js", "tesseract-core-lstm.wasm.js"],
  ["@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz", "eng.traineddata.gz"],
  ["tesseract.js/LICENSE.md", "LICENSE.txt"],
])
  copyFileSync("node_modules/" + from, root + "/" + to);
writeFileSync(
  root + "/NOTICE.txt",
  "Tesseract.js, Tesseract.js Core and Tesseract English recognition data. Apache License 2.0. See LICENSE.txt.\nhttps://github.com/naptha/tesseract.js\nhttps://github.com/naptha/tesseract.js-core\nhttps://github.com/tesseract-ocr/tessdata_fast\n",
);
