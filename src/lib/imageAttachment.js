const MAX_EDGE_PX = 1280;
const JPEG_QUALITY = 0.86;
const KEEP_ORIGINAL_MAX_BYTES = 1.2 * 1024 * 1024;
const PASSTHROUGH_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/gif',
]);
const IMAGE_EXTENSION_RE = /\.(png|jpe?g|webp|gif|heic|heif|bmp)$/i;
const MIME_BY_EXTENSION = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif',
  heic: 'image/heic',
  heif: 'image/heif',
  bmp: 'image/bmp',
};

export const MAX_ATTACHMENTS = 4;
export const MAX_ATTACHMENT_BYTES = 15 * 1024 * 1024;
export const MAX_TOTAL_ATTACHMENT_BYTES = 30 * 1024 * 1024;

export function resolveImageMime(file) {
  if (file.type?.startsWith('image/')) return file.type;
  const ext = (file.name?.split('.').pop() || '').toLowerCase();
  return MIME_BY_EXTENSION[ext] || '';
}

export function isImageFile(file) {
  if (file.type === 'image/svg+xml') return false;
  if (file.type?.startsWith('image/')) return true;
  return !file.type && IMAGE_EXTENSION_RE.test(file.name || '');
}

function readAsDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(reader.error || new Error('Gambar tidak dapat dibaca.'));
    reader.readAsDataURL(blob);
  });
}

function loadImageElement(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Gambar tidak dapat diproses.'));
    };
    img.src = url;
  });
}

async function encodeDownscaledJpeg(img) {
  const width = img.naturalWidth || img.width;
  const height = img.naturalHeight || img.height;
  if (!width || !height) throw new Error('Gambar kosong.');

  const scale = Math.min(1, MAX_EDGE_PX / Math.max(width, height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));

  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Fitur pemrosesan gambar tidak tersedia di browser ini.');
  // White backdrop keeps transparent PNGs readable once encoded as JPEG.
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  const blob = await new Promise((resolve) => {
    canvas.toBlob(resolve, 'image/jpeg', JPEG_QUALITY);
  });
  if (!blob) throw new Error('Gambar tidak dapat diubah ke format yang diperlukan.');
  return blob;
}

function toJpegName(name) {
  if (!name) return 'image.jpg';
  return /\.[^./\\]+$/.test(name) ? name.replace(/\.[^./\\]+$/, '.jpg') : `${name}.jpg`;
}

export async function prepareImageAttachment(file) {
  const originalMime = resolveImageMime(file);
  let blob = file;
  let mimeType = originalMime;
  let name = file.name || 'image';

  const canPassThrough =
    PASSTHROUGH_MIME_TYPES.has(originalMime) && file.size <= KEEP_ORIGINAL_MAX_BYTES;

  let img = null;
  try {
    img = await loadImageElement(file);
  } catch {
    img = null;
  }

  if (img) {
    const needsResize = Math.max(img.naturalWidth, img.naturalHeight) > MAX_EDGE_PX;
    if (needsResize || !canPassThrough) {
      try {
        const resized = await encodeDownscaledJpeg(img);
        if (!canPassThrough || resized.size < file.size) {
          blob = resized;
          mimeType = 'image/jpeg';
          name = toJpegName(name);
        }
      } catch {
        // Fall back to the original file below.
      }
    }
  }

  if (!mimeType) throw new Error('Jenis gambar tidak didukung.');

  const dataUrl = await readAsDataUrl(blob);
  return {
    id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    mimeType,
    size: blob.size,
    dataUrl,
  };
}
