export function console_image(src: string | HTMLCanvasElement | HTMLImageElement) {
  const logImage = (img: HTMLImageElement | HTMLCanvasElement) => {
    // Create a temporary canvas
    const tempCanvas = document.createElement("canvas");
    tempCanvas.width = img.width;
    tempCanvas.height = img.height;
    const tempCtx = tempCanvas.getContext("2d");

    if (tempCtx) {
      // Draw the asset image to the canvas
      tempCtx.drawImage(img, 0, 0);

      // Convert to data URL and log
      const dataURL = tempCanvas.toDataURL();
      console.log("image asset as data URL:", dataURL);

      const imageLog = `
        display: inline-block;
        background: url(${dataURL});
        background-size: contain;
        background-repeat: no-repeat;
        padding: ${img.height / 4}px ${img.width / 4}px;
      `;
      console.log("%c ", imageLog);
    }

    tempCanvas.remove();
  };

  if (typeof src === "string") {
    const img = new Image();
    img.onload = () => logImage(img);
    img.src = src;
  } else if (src instanceof HTMLCanvasElement) {
    logImage(src);
  } else if (src.complete) {
    logImage(src);
  } else {
    src.onload = () => logImage(src);
  }
}
