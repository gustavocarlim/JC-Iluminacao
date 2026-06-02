import React from "react";
import { Link } from "react-router-dom";
import { MessageCircle, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { useCart } from "../context/useCart";
import { buildCartMessage, buildWhatsAppUrl, formatCurrency } from "../utils/commerce";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart();
  const checkoutUrl = items.length ? buildWhatsAppUrl(buildCartMessage(items)) : "#";

  if (!items.length) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center shadow-sm">
          <ShoppingCart size={44} className="mx-auto mb-4 text-gray-300" />
          <h1 className="text-2xl font-bold text-gray-900">Seu carrinho está vazio</h1>
          <p className="mt-2 text-gray-500">
            Adicione produtos ao pedido e envie tudo junto para o atendimento.
          </p>
          <Link
            to="/products"
            className="mt-6 inline-flex rounded-xl bg-[#393C99] px-6 py-3 font-bold text-white transition hover:bg-[#2a2c75]"
          >
            Ver produtos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-bold text-[#393C99]">Carrinho</h1>
          <p className="mt-1 text-gray-500">
            Revise os itens antes de enviar o pedido pelo WhatsApp.
          </p>
        </div>
        <button
          onClick={clearCart}
          className="w-fit rounded-lg px-4 py-2 text-sm font-semibold text-red-500 transition hover:bg-red-50"
        >
          Limpar carrinho
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <section className="space-y-4">
          {items.map(({ product, quantity }) => (
            <article
              key={product.id}
              className="grid gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:grid-cols-[112px_1fr_auto]"
            >
              <Link to={`/product/${product.id}`} className="aspect-square rounded-xl bg-gray-50 p-3">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-contain mix-blend-multiply"
                  loading="lazy"
                  decoding="async"
                />
              </Link>

              <div className="min-w-0">
                <div className="text-xs font-bold uppercase tracking-wide text-gray-400">
                  {product.category}
                </div>
                <Link
                  to={`/product/${product.id}`}
                  className="mt-1 block text-lg font-bold text-gray-900 hover:text-[#393C99]"
                >
                  {product.name}
                </Link>
                <p className="mt-2 text-sm text-gray-500 line-clamp-2">{product.description}</p>
                <div className="mt-3 font-bold text-[#393C99]">
                  {formatCurrency(product.price)}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                <div className="flex h-10 items-center overflow-hidden rounded-lg border border-gray-200">
                  <button
                    onClick={() => updateQuantity(product.id, quantity - 1)}
                    className="grid h-10 w-10 place-items-center text-gray-500 transition hover:bg-gray-50"
                    aria-label="Diminuir quantidade"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="grid h-10 w-10 place-items-center text-sm font-bold text-gray-800">
                    {quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(product.id, quantity + 1)}
                    className="grid h-10 w-10 place-items-center text-gray-500 transition hover:bg-gray-50"
                    aria-label="Aumentar quantidade"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <button
                  onClick={() => removeItem(product.id)}
                  className="grid h-10 w-10 place-items-center rounded-lg text-red-500 transition hover:bg-red-50"
                  aria-label="Remover item"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </article>
          ))}
        </section>

        <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900">Resumo do pedido</h2>
          <div className="mt-5 space-y-3 border-b border-gray-100 pb-5 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <strong className="text-gray-900">{formatCurrency(subtotal)}</strong>
            </div>
            <div className="flex justify-between">
              <span>Entrega ou retirada</span>
              <span>A combinar</span>
            </div>
          </div>
          <div className="mt-5 flex items-end justify-between">
            <span className="font-semibold text-gray-600">Total estimado</span>
            <strong className="text-2xl text-[#393C99]">{formatCurrency(subtotal)}</strong>
          </div>
          <a
            href={checkoutUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-[#25D366] px-5 py-4 text-center text-lg font-bold text-white shadow-lg transition hover:bg-[#20bd5a]"
          >
            <MessageCircle size={22} />
            Enviar pedido
          </a>
          <p className="mt-3 text-center text-xs text-gray-400">
            O atendimento confirma estoque, pagamento e retirada/entrega.
          </p>
        </aside>
      </div>
    </div>
  );
}
