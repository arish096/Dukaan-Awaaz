// Export the ledger as a CSV the shopkeeper can share or open in Excel.
function ledgerCsv() {
  const rows = [['Customer', 'Baaki (INR)']];
  Object.keys(db.customers)
    .sort((a, b) => db.customers[b].balance - db.customers[a].balance)
    .forEach(n => rows.push([n, db.customers[n].balance]));
  return rows.map(r => r.map(csvCell).join(',')).join('\n');
}
function csvCell(v) {
  const s = String(v);
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
function historyCsv() {
  const rows = [['Date', 'Customer', 'Type', 'Total', 'Paid', 'Due', 'Amount']];
  db.log.forEach(e => rows.push([
    new Date(e.ts).toLocaleString('en-IN'), e.name, e.type,
    e.total ?? '', e.paid ?? '', e.due ?? '', e.amount ?? ''
  ]));
  return rows.map(r => r.map(csvCell).join(',')).join('\n');
}
function downloadCsv(name, text) {
  const blob = new Blob(['\ufeff' + text], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
document.getElementById('export').onclick = () => {
  if (!Object.keys(db.customers).length) return say('Abhi export karne ko kuch nahi hai.', false);
  downloadCsv('khata-balances.csv', ledgerCsv());
  downloadCsv('khata-history.csv', historyCsv());
  say('Khata CSV download ho gaya.', false);
};
