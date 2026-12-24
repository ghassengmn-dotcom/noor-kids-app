// ============================================================================
// Parent Voice Recording Studio (IndexedDB + MediaRecorder)
// Lets Mom or Dad record their own warm voice for any letter, animal, or word.
// Recordings stay 100% offline on the device.
// ============================================================================

const DB_NAME = 'noor-kids-voices-db';
const STORE_NAME = 'recordings';

function openVoiceDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export class VoiceRecorderStore {
  constructor() {
    this.recordedIds = new Set();
    this.mediaRecorder = null;
    this.stream = null;
    this.chunks = [];
    this.activeAudio = null;
  }

  async init() {
    try {
      const db = await openVoiceDb();
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const keys = await new Promise((resolve, reject) => {
        const req = store.getAllKeys();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
      this.recordedIds = new Set(keys);
    } catch {
      this.recordedIds = new Set();
    }
    return this.recordedIds;
  }

  has(id) {
    return this.recordedIds.has(id);
  }

  async saveBlob(id, blob) {
    const db = await openVoiceDb();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(blob, id);
    await new Promise((resolve, reject) => {
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
    this.recordedIds.add(id);
  }

  async getBlob(id) {
    if (!this.recordedIds.has(id)) return null;
    try {
      const db = await openVoiceDb();
      const tx = db.transaction(STORE_NAME, 'readonly');
      return await new Promise((resolve, reject) => {
        const req = tx.objectStore(STORE_NAME).get(id);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return null;
    }
  }

  async remove(id) {
    try {
      const db = await openVoiceDb();
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      await new Promise((resolve, reject) => {
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
      this.recordedIds.delete(id);
    } catch {
      this.recordedIds.delete(id);
    }
  }

  async play(id, onStart, onEnd) {
    const blob = await this.getBlob(id);
    if (!blob) return false;
    this.stopPlayback();
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    this.activeAudio = audio;
    if (onStart) onStart();
    audio.onended = () => {
      URL.revokeObjectURL(url);
      if (this.activeAudio === audio) this.activeAudio = null;
      if (onEnd) onEnd();
    };
    audio.onerror = () => {
      URL.revokeObjectURL(url);
      if (this.activeAudio === audio) this.activeAudio = null;
      if (onEnd) onEnd();
    };
    try {
      await audio.play();
      return true;
    } catch {
      URL.revokeObjectURL(url);
      if (onEnd) onEnd();
      return false;
    }
  }

  stopPlayback() {
    if (this.activeAudio) {
      try {
        this.activeAudio.pause();
      } catch {
        // ignore
      }
      this.activeAudio = null;
    }
  }

  isSupported() {
    return typeof navigator !== 'undefined' &&
      Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) &&
      typeof MediaRecorder !== 'undefined';
  }

  async startRecording() {
    if (!this.isSupported()) {
      throw new Error('UNSUPPORTED');
    }
    this.chunks = [];
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    this.mediaRecorder = new MediaRecorder(this.stream);
    this.mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) this.chunks.push(e.data);
    };
    this.mediaRecorder.start();
  }

  async stopRecording(id) {
    if (!this.mediaRecorder) return false;
    const rec = this.mediaRecorder;
    const blob = await new Promise((resolve) => {
      rec.onstop = () => {
        resolve(new Blob(this.chunks, { type: rec.mimeType || 'audio/webm' }));
      };
      rec.stop();
    });
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
    this.mediaRecorder = null;
    this.chunks = [];
    await this.saveBlob(id, blob);
    return true;
  }
}
