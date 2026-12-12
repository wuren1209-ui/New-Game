export const GameDB = {
  dbName: 'LineageMPaladinDB',
  storeName: 'saves',
  db: null,

  async init() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(this.dbName, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(this.storeName)) {
          db.createObjectStore(this.storeName, { keyPath: 'id' });
        }
      };
      req.onsuccess = (e) => {
        this.db = e.target.result;
        resolve(this.db);
      };
      req.onerror = (e) => reject(e.target.error);
    });
  },

  async saveCharacter(charData) {
    if (!this.db) await this.init();
    charData.lastSaved = Date.now();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(this.storeName, 'readwrite');
      const store = tx.objectStore(this.storeName);
      const req = store.put({ id: 'active_slot', data: charData });
      req.onsuccess = () => resolve(true);
      req.onerror = (e) => reject(e.target.error);
    });
  },

  async loadCharacter() {
    if (!this.db) await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(this.storeName, 'readonly');
      const store = tx.objectStore(this.storeName);
      const req = store.get('active_slot');
      req.onsuccess = () => resolve(req.result ? req.result.data : null);
      req.onerror = (e) => reject(e.target.error);
    });
  },

  exportJSON(charData) {
    const payload = { version: 1, timestamp: Date.now(), character: charData };
    return btoa(encodeURIComponent(JSON.stringify(payload)));
  },

  importJSON(base64Str) {
    const raw = JSON.parse(decodeURIComponent(atob(base64Str.trim())));
    if (!raw || !raw.character || !raw.character.classId) {
      throw new Error('無效的存檔驗證格式');
    }
    return raw.character;
  }
};
