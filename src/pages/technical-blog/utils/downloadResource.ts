import type { Resource } from '../../../types/content';

/** Return a verified Blob. The caller owns the controller and its lifecycle. */
export async function fetchResource(resource: Resource, signal?: AbortSignal) {
  const base = (process.env.PUBLIC_URL || '').replace(/\/$/, '');
  const response = await fetch(`${base}/resources/${resource.fileName}`, { signal: signal ?? null });
  if (!response.ok) throw new Error('This resource is unavailable. Please try again shortly.');
  const blob = await response.blob();
  const bytes = new Uint8Array(await blob.slice(0, 5).arrayBuffer());
  const isPdf = bytes.length >= 5 && String.fromCharCode(...bytes) === '%PDF-';
  const isZip = bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04;
  if ((resource.format === 'pdf' && !isPdf) || (resource.format === 'zip' && !isZip) || blob.size !== resource.bytes) {
    throw new Error('The resource file is missing or incomplete. Please refresh and try again.');
  }
  return new Blob([blob], { type: resource.format === 'pdf' ? 'application/pdf' : 'application/zip' });
}

export function saveResource(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  try { link.click(); } finally {
    link.remove();
    // Keep the object URL alive long enough for browsers to start the transfer.
    window.setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
}
