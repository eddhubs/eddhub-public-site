import { parseOrderSlipDetails } from "./app/order-slip-details.ts";
import { areaPrice, amount } from "./app/pay-rules.ts";

// The authenticated app reader needs a verified account. The public exercise
// keeps recognition on the device and shares the app's field and pricing rules.
export const sampleLines = [
  "THE BURGER BAR",
  "Order ref: 042",
  "Delivery address:",
  "14 Sample Street, Scone",
  "PH2 6AB",
];
const rates = [
  { name: "Scone", pence: 500 },
  { name: "Bridge of Earn", pence: 600 },
  { name: "Perth", pence: 450 },
];
export function practiceRate(address: string) {
  const price = areaPrice([address], rates);
  return price ? { value: amount(price.pence), label: price.label } : null;
}

export function readFields(text: string) {
  const { streetAddress = "", postcode = "", orderReference = "" } = parseOrderSlipDetails(text);
  return { streetAddress, postcode, orderReference };
}

export async function recognise(file: File | undefined, signal: AbortSignal) {
  if (file && (file.size > 12 * 1024 * 1024 || !/^image\/(jpeg|webp|png)$/i.test(file.type))) {
    throw Error("format");
  }
  const image = document.createElement("canvas");
  const ctx = image.getContext("2d");
  if (!ctx) throw Error("canvas");
  if (file) {
    const source = await createImageBitmap(file);
    try {
      const scale = Math.min(1, 1800 / source.width, 2600 / source.height);
      image.width = Math.round(source.width * scale);
      image.height = Math.round(source.height * scale);
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, image.width, image.height);
      ctx.drawImage(source, 0, 0, image.width, image.height);
    } finally {
      source.close();
    }
  } else {
    image.width = 890;
    image.height = 404;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, image.width, image.height);
    ctx.fillStyle = "#111";
    ctx.font = "bold 50px Arial, sans-serif";
    sampleLines.forEach((line, i) => ctx.fillText(line, 42, 76 + 70 * i));
  }
  signal.throwIfAborted();
  const { createWorker, OEM, PSM } = await import("tesseract.js");
  signal.throwIfAborted();
  const root = location.origin + "/reader";
  const worker = await createWorker("eng", OEM.LSTM_ONLY, {
    workerPath: root + "/worker.min.js",
    corePath: root + "/tesseract-core-lstm.wasm.js",
    langPath: root,
    workerBlobURL: false,
    cacheMethod: "none",
    errorHandler: () => {},
  });
  const terminate = () => void worker.terminate();
  try {
    signal.throwIfAborted();
    signal.addEventListener("abort", terminate, { once: true });
    await worker.setParameters({ tessedit_pageseg_mode: PSM.SINGLE_BLOCK });
    const { data } = await worker.recognize(image);
    return readFields(data.text);
  } finally {
    image.width = image.height = 0;
    signal.removeEventListener("abort", terminate);
    if (!signal.aborted) terminate();
  }
}
