const mode = (process.env.STORE || 'memory').toLowerCase();

let baseStore;
if (mode === 'db') baseStore = require('./dbStore');
else baseStore = require('./memoryStore');

// ✅ Wrapper: agregamos alias para mantener compatibilidad
const store = {
  ...baseStore,

  // Alias: algunos controllers viejos llaman listSalesAll()
  async listSalesAll(...args) {
    if (typeof baseStore.listSalesAll === 'function') {
      return await baseStore.listSalesAll(...args);
    }
    if (typeof baseStore.listSales === 'function') {
      return await baseStore.listSales(...args);
    }
    // fallback seguro
    return [];
  },
};

module.exports = store;
