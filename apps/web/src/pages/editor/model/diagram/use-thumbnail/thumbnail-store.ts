import { SITE } from "@shared/config/site";

import { idbCompletion, idbRequest } from "../store";

const DATABASE = "rhumb-thumbnails";
const STORE_NAME = "thumbnails";
const SAVED_AT = "savedAt";
const LIMIT = 100;

let connection: Promise<IDBDatabase> | undefined;

function open(): Promise<IDBDatabase> {
  connection ??= new Promise((resolve, reject) => {
    const opening = indexedDB.open(DATABASE, 1);

    opening.onupgradeneeded = () => {
      opening.result
        .createObjectStore(STORE_NAME)
        .createIndex(SAVED_AT, SAVED_AT);
    };
    opening.onsuccess = () => {
      resolve(opening.result);
    };
    opening.onerror = () => {
      reject(opening.error ?? new Error("The browser storage did not open"));
    };
  });

  return connection;
}

function versioned(key: string): string {
  return `${SITE.version}\n${key}`;
}

export async function readThumbnail(key: string): Promise<string | undefined> {
  try {
    const database = await open();
    const record = (await idbRequest(
      database
        .transaction(STORE_NAME)
        .objectStore(STORE_NAME)
        .get(versioned(key)),
    )) as { svg: string } | undefined;

    return record?.svg;
  } catch {
    return undefined;
  }
}

export async function writeThumbnail(key: string, svg: string): Promise<void> {
  try {
    const database = await open();
    const transaction = database.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    const done = idbCompletion(transaction);

    store.put({ svg, [SAVED_AT]: Date.now() }, versioned(key));

    const count = store.count();

    count.onsuccess = () => {
      let excess = count.result - LIMIT;

      if (excess <= 0) {
        return;
      }

      const oldest = store.index(SAVED_AT).openKeyCursor();

      oldest.onsuccess = () => {
        const cursor = oldest.result;

        if (cursor !== null && excess > 0) {
          store.delete(cursor.primaryKey);
          excess -= 1;
          cursor.continue();
        }
      };
    };

    await done;
  } catch {
    // A full or blocked storage only means that the preview is drawn again
  }
}
