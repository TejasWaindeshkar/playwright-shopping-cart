function addProductToSelection(selection, name, quantity = 1, unitPrice) {
  const existing = selection.get(name);
  const selectedUnitPrice = existing?.unitPrice ?? unitPrice;
  if (!selectedUnitPrice) {
    throw new Error(`No unit-price test data is configured for ${name}.`);
  }
  selection.set(name, {
    name,
    unitPrice: selectedUnitPrice,
    quantity: (existing?.quantity ?? 0) + quantity,
  });
}

function calculateGrandTotal(selection) {
  let totalCents = 0;
  for (const product of selection.values()) {
    const unitPriceCents = Math.round(Number(product.unitPrice.replace('$', '')) * 100);
    totalCents += unitPriceCents * product.quantity;
  }
  return `$${(totalCents / 100).toFixed(2)}`;
}

module.exports = { addProductToSelection, calculateGrandTotal };
