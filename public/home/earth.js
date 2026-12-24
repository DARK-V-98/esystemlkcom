// Runs in a dedicated worker when OffscreenCanvas is available.
// Older browsers can load this same builder as a classic script.
function buildEarth() {
  const rad = Math.PI / 180;
  function vector(lat, lng) {
    const radius = Math.cos(lat * rad);
    return [radius * Math.sin(lng * rad), Math.sin(lat * rad), radius * Math.cos(lng * rad)];
  }

  const mask =
    typeof OffscreenCanvas === "function"
      ? new OffscreenCanvas(2160, 1080)
      : document.createElement("canvas");
  mask.width = 2160;
  mask.height = 1080;
  const pen = mask.getContext("2d", { willReadFrequently: true });
  const shore = [];
  pen.beginPath();
  for (const ring of coasts) {
    const edge = [];
    for (let j = 0; j < ring.length; j += 2) {
      const lng = ring[j] / 100,
        lat = ring[j + 1] / 100;
      const x = (180 + lng) * 6,
        y = (90 - lat) * 6;
      if (!j) pen.moveTo(x, y);
      else pen.lineTo(x, y);
      const point = vector(lat, lng);
      if (
        !edge.length ||
        Math.hypot(
          point[0] - edge.at(-1)[0],
          point[1] - edge.at(-1)[1],
          point[2] - edge.at(-1)[2],
        ) > 0.008
      )
        edge.push(point);
    }
    pen.closePath();
    if (edge.length > 2) shore.push(edge);
  }
  pen.fill("evenodd");
  const maskData = pen.getImageData(0, 0, 2160, 1080).data;
  const land = [];
  for (let row = 0; row < 164; row++) {
    const lat = row * 1.1 - 89.8;
    const step = 1.1 / Math.cos(lat * rad);
    for (let lng = -180; lng < 180; lng += step) {
      const offset = Math.floor((90 - lat) * 6) * 2160 + Math.floor((lng + 180) * 6);
      if (maskData[offset * 4 + 3] > 100) land.push(vector(lat, lng));
    }
  }
  return { land, shore };
}

if (typeof importScripts === "function") {
  importScripts("./world-map.js");
  self.postMessage(buildEarth());
}
