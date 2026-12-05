import { inflateRawSync } from "node:zlib";

const END_OF_DIRECTORY = 0x06054b50;
const CENTRAL_ENTRY = 0x02014b50;
const STORED = 0;
const DEFLATED = 8;

export function readZip(bytes: Uint8Array): ReadonlyMap<string, Uint8Array> {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const files = new Map<string, Uint8Array>();
  let end = bytes.byteLength - 22;

  while (end >= 0 && view.getUint32(end, true) !== END_OF_DIRECTORY) {
    end -= 1;
  }

  if (end < 0) {
    throw new Error("The archive has no central directory");
  }

  const count = view.getUint16(end + 10, true);
  let offset = view.getUint32(end + 16, true);

  for (let index = 0; index < count; index += 1) {
    if (view.getUint32(offset, true) !== CENTRAL_ENTRY) {
      throw new Error("The central directory is damaged");
    }

    const method = view.getUint16(offset + 10, true);
    const size = view.getUint32(offset + 20, true);
    const nameLength = view.getUint16(offset + 28, true);
    const extraLength = view.getUint16(offset + 30, true);
    const commentLength = view.getUint16(offset + 32, true);
    const local = view.getUint32(offset + 42, true);
    const name = new TextDecoder().decode(
      bytes.subarray(offset + 46, offset + 46 + nameLength),
    );
    const start =
      local +
      30 +
      view.getUint16(local + 26, true) +
      view.getUint16(local + 28, true);
    const raw = bytes.subarray(start, start + size);

    if (!name.endsWith("/")) {
      if (method !== STORED && method !== DEFLATED) {
        throw new Error(
          `Unsupported compression ${String(method)} for ${name}`,
        );
      }

      files.set(name, method === STORED ? raw : inflateRawSync(raw));
    }

    offset += 46 + nameLength + extraLength + commentLength;
  }

  return files;
}
