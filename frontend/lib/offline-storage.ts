const DB_NAME = "disastersense-offline";
const DB_VERSION = 1;
const STORE_NAME = "cache";

interface OfflineRecord {
  key: string;
  data: unknown;
  updatedAt: number;
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined") {
      reject(
        new Error(
          "IndexedDB is only available in the browser"
        )
      );
      return;
    }

    const request = indexedDB.open(
      DB_NAME,
      DB_VERSION
    );

    request.onerror = () => {
      reject(request.error);
    };

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onupgradeneeded = () => {
      const db = request.result;

      if (
        !db.objectStoreNames.contains(
          STORE_NAME
        )
      ) {
        db.createObjectStore(STORE_NAME, {
          keyPath: "key",
        });
      }
    };
  });
}

export async function saveOfflineData(
  key: string,
  data: unknown
): Promise<void> {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      STORE_NAME,
      "readwrite"
    );

    const store =
      transaction.objectStore(STORE_NAME);

    const record: OfflineRecord = {
      key,
      data,
      updatedAt: Date.now(),
    };

    store.put(record);

    transaction.oncomplete = () => {
      resolve();
    };

    transaction.onerror = () => {
      reject(transaction.error);
    };
  });
}

export async function getOfflineData<T>(
  key: string
): Promise<T | null> {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      STORE_NAME,
      "readonly"
    );

    const store =
      transaction.objectStore(STORE_NAME);

    const request = store.get(key);

    request.onsuccess = () => {
      const record =
        request.result as
          | OfflineRecord
          | undefined;

      if (!record) {
        resolve(null);
        return;
      }

      resolve(record.data as T);
    };

    request.onerror = () => {
      reject(request.error);
    };
  });
}

export async function clearOfflineData(
  key: string
): Promise<void> {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      STORE_NAME,
      "readwrite"
    );

    const store =
      transaction.objectStore(STORE_NAME);

    store.delete(key);

    transaction.oncomplete = () => {
      resolve();
    };

    transaction.onerror = () => {
      reject(transaction.error);
    };
  });
}

export async function addPendingIncident(
  incident: unknown
): Promise<void> {
  const existing =
    await getOfflineData<any[]>(
      "pending-incidents"
    );

  const pendingIncidents = existing || [];

  pendingIncidents.push({
    localId: `offline-${Date.now()}-${Math.random()
      .toString(36)
      .substring(2, 8)}`,
    incident,
    createdAt: new Date().toISOString(),
    syncStatus: "pending",
  });

  await saveOfflineData(
    "pending-incidents",
    pendingIncidents
  );
}


export async function getPendingIncidents(): Promise<
  any[]
> {
  const pending =
    await getOfflineData<any[]>(
      "pending-incidents"
    );

  return pending || [];
}


export async function removePendingIncident(
  localId: string
): Promise<void> {
  const pending =
    await getPendingIncidents();

  const remaining = pending.filter(
    (item) => item.localId !== localId
  );

  await saveOfflineData(
    "pending-incidents",
    remaining
  );
}