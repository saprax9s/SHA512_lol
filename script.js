async function generateSeal() {
  const input = document.getElementById("inputText").value;
  const encoder = new TextEncoder();
  const data = encoder.encode(input);
  const hashBuffer = await crypto.subtle.digest("SHA-512", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

  const rgbChunks = [];
  for (let i = 0; i < hex.length - 5; i += 6) {
    const r = parseInt(hex.slice(i, i + 2), 16);
    const g = parseInt(hex.slice(i + 2, i + 4), 16);
    const b = parseInt(hex.slice(i + 4, i + 6), 16);
    rgbChunks.push([r, g, b]);
  }

  const canvas = document.getElementById("sealCanvas");
  const scale = 40;
  const width = 7;
  const height = Math.ceil(rgbChunks.length / width);
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext("2d");

  rgbChunks.forEach((color, i) => {
    const x = (i % width) * scale;
    const y = Math.floor(i / width) * scale;
    ctx.fillStyle = `rgb(${color[0]}, ${color[1]}, ${color[2]})`;
    ctx.fillRect(x, y, scale, scale);
  });
}

function downloadSeal() {
  const canvas = document.getElementById("sealCanvas");
  const link = document.createElement("a");
  link.download = "sha512_color_seal.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

// 🌈 Random seal preview on page load
window.onload = () => {
  const canvas = document.getElementById("sealCanvas");
  const ctx = canvas.getContext("2d");
  const scale = 40;
  const width = 7;
  const height = 3;
  canvas.width = width * scale;
  canvas.height = height * scale;

  for (let i = 0; i < width * height; i++) {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    const x = (i % width) * scale;
    const y = Math.floor(i / width) * scale;
    ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
    ctx.fillRect(x, y, scale, scale);
  }
};