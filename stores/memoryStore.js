// stores/memoryStore.js

// ===== DATA EN MEMORIA =====
let clients = [];
let sales = [];
let payments = [];

let nextClientId = 1;
let nextSaleId = 1;
let nextPaymentId = 1;

// ===== CLIENTES =====
async function listClients() {
  return clients;
}

async function getClient(id) {
  return clients.find(c => c.id === Number(id)) || null;
}

async function addClient(data) {
  const client = {
    id: nextClientId++,
    full_name: data.full_name || data.nombre,
    phone: data.phone || '',
  };
  clients.push(client);
  return client;
}

// ===== VENTAS =====
async function listSales() {
  return sales;
}

// 🔑 ESTA ES LA CLAVE
async function listSalesAll() {
  return sales;
}

async function getSale(id) {
  return sales.find(s => s.id === Number(id)) || null;
}

async function addSale(data) {
  const sale = {
    id: nextSaleId++,
    sale_type: data.sale_type || 'CANTERA',
    client_id: data.client_id || null,
    final_price: Number(data.final_price || 0),
    paid_amount: 0,
  };
  sales.push(sale);
  return sale;
}

// ===== PAGOS =====
async function listPayments() {
  return payments;
}

async function addPayment(data) {
  const payment = {
    id: nextPaymentId++,
    sale_id: data.sale_id,
    amount: Number(data.amount),
    paid_datetime: new Date(),
  };
  payments.push(payment);

  // actualizar venta
  const sale = sales.find(s => s.id === data.sale_id);
  if (sale) sale.paid_amount += Number(data.amount);

  return payment;
}

// ===== EXPORTS =====
module.exports = {
  // clientes
  listClients,
  getClient,
  addClient,

  // ventas
  listSales,
  listSalesAll,
  getSale,
  addSale,

  // pagos
  listPayments,
  addPayment,
};
