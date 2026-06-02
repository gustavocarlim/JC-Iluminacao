import { STORE_CONFIG } from "../data/storeConfig";

export const formatCurrency = (value) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);

export const buildWhatsAppUrl = (message) =>
  `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const buildProductMessage = (product, quantity = 1) =>
  [
    `Olá! Tenho interesse neste produto:`,
    `${quantity}x ${product.name}`,
    `Valor unitário: ${formatCurrency(product.price)}`,
    `Total: ${formatCurrency(product.price * quantity)}`,
  ].join("\n");

export const buildCartMessage = (items) => {
  const subtotal = items.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const lines = items.map((item) => {
    const itemTotal = item.product.price * item.quantity;
    return `- ${item.quantity}x ${item.product.name} (${formatCurrency(itemTotal)})`;
  });

  return [
    "Olá! Gostaria de finalizar este pedido:",
    ...lines,
    "",
    `Total estimado: ${formatCurrency(subtotal)}`,
    "",
    "Pode confirmar disponibilidade, forma de pagamento e entrega/retirada?",
  ].join("\n");
};

