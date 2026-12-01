import { useEffect, useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { BUSINESS_INFO } from "../data/business";
import type { CartItem } from "../hooks/useCart";
import { SafeImage } from "./SafeImage";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  subtotal: number;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

type ServiceMode = "Dine-in" | "Takeaway" | "Delivery";

export function CartDrawer({
  isOpen,
  onClose,
  items,
  subtotal,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [serviceMode, setServiceMode] = useState<ServiceMode>("Takeaway");
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [orderNotes, setOrderNotes] = useState("");
  const [formError, setFormError] = useState("");
  const [demoReceipt, setDemoReceipt] = useState<{
    refId: string;
    mode: ServiceMode;
    name: string;
    total: number;
    itemCount: number;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digits = customerPhone.replace(/\D/g, "");
    if (customerName.trim().length < 2) {
      setFormError("Please enter your name for the demonstration summary.");
      return;
    }
    if (digits.length < 10) {
      setFormError("Please enter a valid 10-digit phone number.");
      return;
    }
    setFormError("");
    const count = items.reduce((sum, i) => sum + i.quantity, 0);
    setDemoReceipt({
      refId: `DEMO-${Math.floor(1000 + Math.random() * 9000)}`,
      mode: serviceMode,
      name: customerName.trim(),
      total: subtotal,
      itemCount: count,
    });
    onClearCart();
    setCheckoutOpen(false);
  };

  const resetReceipt = () => {
    setDemoReceipt(null);
    setCustomerName("");
    setCustomerPhone("");
    setOrderNotes("");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Order Bag and Demonstration Checkout"
      className="fixed inset-0 z-50 flex justify-end bg-[#080605]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-[#15100D] border-l border-[#D4A373]/20 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#D4A373]/15 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#C89B6E]" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold text-[#F5EFE6]">
              Your Order Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order bag"
            className="w-10 h-10 rounded-lg border border-[#D4A373]/20 flex items-center justify-center text-[#F5EFE6] hover:bg-[#221B17] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Demonstration Banner */}
        <div className="px-5 py-3 bg-[#1E1712] border-b border-[#D4A373]/15 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-[#E2B887] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs text-[#D6CBC0] leading-relaxed">
            <strong className="text-[#F5EFE6]">Demonstration Checkout:</strong> Cart items save
            locally in your browser. Online checkout is a preview only and does not submit a live
            order to Mud Cups DLF Newtown.
          </p>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {demoReceipt ? (
            <div className="p-5 rounded-xl bg-[#1B1511] border border-[#C89B6E]/35 space-y-4">
              <div className="flex items-center gap-2.5 text-[#C89B6E]">
                <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                <span className="text-sm font-semibold">
                  Demonstration Receipt ({demoReceipt.refId})
                </span>
              </div>
              <p className="text-sm text-[#D6CBC0] leading-relaxed">
                This is a <strong className="text-[#F5EFE6]">demonstration preview only</strong>—no
                real order was transmitted to the café.
              </p>
              <div className="p-3.5 rounded-lg bg-[#120D0B] border border-[#D4A373]/15 space-y-1.5 text-xs text-[#B8ADA2]">
                <div className="flex justify-between">
                  <span>Guest</span>
                  <span className="text-[#F5EFE6] font-medium">{demoReceipt.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Service Type</span>
                  <span className="text-[#F5EFE6] font-medium">{demoReceipt.mode}</span>
                </div>
                <div className="flex justify-between">
                  <span>Sample Items</span>
                  <span className="text-[#F5EFE6] font-medium tabular-nums">
                    {demoReceipt.itemCount}
                  </span>
                </div>
                <div className="flex justify-between pt-1.5 border-t border-[#D4A373]/10 text-sm">
                  <span className="text-[#F5EFE6] font-semibold">Sample Total</span>
                  <span className="text-[#E2B887] font-semibold tabular-nums">
                    ₹{demoReceipt.total}
                  </span>
                </div>
              </div>
              <div className="pt-2 space-y-2.5">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-lg bg-[#C89B6E] hover:bg-[#D8AE82] text-[#140F0C] text-sm font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.phoneDisplay} to Order</span>
                </a>
                <button
                  type="button"
                  onClick={resetReceipt}
                  className="w-full px-4 py-2.5 min-h-[42px] rounded-lg border border-[#D4A373]/25 text-sm font-medium text-[#F5EFE6] hover:bg-[#221B17] cursor-pointer"
                >
                  Back to Menu
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-[#C89B6E]/50 mb-3" aria-hidden="true" />
              <p className="font-display text-lg font-semibold text-[#F5EFE6] mb-1">
                Your order bag is empty
              </p>
              <p className="text-sm text-[#B8ADA2] max-w-xs mb-6">
                Add coffees, refreshers, or bakery pairings from the sample menu to preview your
                order total.
              </p>
              <a
                href="#menu"
                onClick={onClose}
                className="px-5 py-2.5 min-h-[42px] rounded-lg bg-[#C89B6E] hover:bg-[#D8AE82] text-[#140F0C] text-sm font-semibold transition-colors"
              >
                Explore Sample Menu
              </a>
            </div>
          ) : checkoutOpen ? (
            <form onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-[#F5EFE6]">
                  Demo Order Details
                </h3>
                <button
                  type="button"
                  onClick={() => setCheckoutOpen(false)}
                  className="text-xs font-medium text-[#C89B6E] hover:underline cursor-pointer"
                >
                  ← Edit bag
                </button>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#D6CBC0] mb-2">
                  Service Preference
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(["Dine-in", "Takeaway", "Delivery"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setServiceMode(mode)}
                      className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        serviceMode === mode
                          ? "bg-[#C89B6E] text-[#140F0C]"
                          : "bg-[#1C1612] text-[#C2B7AB] border border-[#D4A373]/15"
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="demo-name" className="block text-xs font-medium text-[#D6CBC0] mb-1.5">
                  Your Name
                </label>
                <input
                  id="demo-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full h-11 px-3 rounded-lg bg-[#100C0A] border border-[#D4A373]/20 text-sm text-[#F5EFE6] focus:border-[#C89B6E] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="demo-phone" className="block text-xs font-medium text-[#D6CBC0] mb-1.5">
                  Phone Number
                </label>
                <input
                  id="demo-phone"
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full h-11 px-3 rounded-lg bg-[#100C0A] border border-[#D4A373]/20 text-sm text-[#F5EFE6] focus:border-[#C89B6E] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="demo-notes" className="block text-xs font-medium text-[#D6CBC0] mb-1.5">
                  Preparation Notes (Optional)
                </label>
                <textarea
                  id="demo-notes"
                  rows={2}
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  placeholder="Less sugar, extra ice, pickup time..."
                  className="w-full p-3 rounded-lg bg-[#100C0A] border border-[#D4A373]/20 text-sm text-[#F5EFE6] focus:border-[#C89B6E] focus:outline-none"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs text-[#F29C8B]">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 min-h-[46px] rounded-lg bg-[#C89B6E] hover:bg-[#D8AE82] text-[#140F0C] text-sm font-semibold transition-colors cursor-pointer"
              >
                Preview Demo Order (₹{subtotal})
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3.5 p-3 rounded-xl bg-[#1B1511] border border-[#D4A373]/12"
                >
                  <div className="w-20 h-16 rounded-lg overflow-hidden bg-[#120D0B] shrink-0">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-[#F5EFE6] truncate">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#B8ADA2]">{item.category}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name} from bag`}
                        className="p-1.5 rounded text-[#9A8E82] hover:text-[#F29C8B] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center gap-2 rounded-md bg-[#120D0B] border border-[#D4A373]/20 px-1.5 py-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-7 h-7 flex items-center justify-center text-[#F5EFE6] hover:text-[#C89B6E] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-semibold tabular-nums min-w-[16px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-7 h-7 flex items-center justify-center text-[#F5EFE6] hover:text-[#C89B6E] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-[#F5EFE6] tabular-nums">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !checkoutOpen && !demoReceipt && (
          <div className="p-5 border-t border-[#D4A373]/15 bg-[#120D0B] space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#B8ADA2]">Sample Subtotal</span>
              <span className="text-xl font-semibold text-[#F5EFE6] tabular-nums">
                ₹{subtotal}
              </span>
            </div>

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={onClearCart}
                className="px-4 py-3 min-h-[44px] rounded-lg border border-[#D4A373]/20 text-xs font-semibold text-[#C2B7AB] hover:text-[#F5EFE6] hover:border-[#D4A373]/40 transition-colors cursor-pointer"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setCheckoutOpen(true)}
                className="flex-1 py-3 min-h-[44px] rounded-lg bg-[#C89B6E] hover:bg-[#D8AE82] text-[#140F0C] text-sm font-semibold transition-colors cursor-pointer"
              >
                Proceed to Demo Checkout
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
