"use client";

export const compressImage = (dataUrl, maxDim = 1100, quality = 0.72) => new Promise((resolve) => {
  try {
    if (!/^data:image\//.test(dataUrl || "")) return resolve(dataUrl); // PDF ou autre : inchangé
    const img = new Image();
    img.onload = () => {
      let w = img.width, h = img.height;
      if (w > maxDim || h > maxDim) { const r = Math.min(maxDim / w, maxDim / h); w = Math.round(w * r); h = Math.round(h * r); }
      const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
      cv.getContext("2d").drawImage(img, 0, 0, w, h);
      resolve(cv.toDataURL("image/jpeg", quality));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  } catch (e) { resolve(dataUrl); }
});
