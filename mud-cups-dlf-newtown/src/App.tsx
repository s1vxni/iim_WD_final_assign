import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { AboutSection } from "./components/AboutSection";
import { CartDrawer } from "./components/CartDrawer";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { GallerySection } from "./components/GallerySection";
import { HeroSection } from "./components/HeroSection";
import { MenuSection } from "./components/MenuSection";
import { Navbar } from "./components/Navbar";
import type { MenuItem } from "./data/menu";
import { useCart } from "./hooks/useCart";

export default function App() {
  const {
    items,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    getItemQuantity,
    totalCount,
    subtotal,
  } = useCart();

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [recentAddedName, setRecentAddedName] = useState<string | null>(null);

  useEffect(() => {
    if (!recentAddedName) return;
    const timer = window.setTimeout(() => setRecentAddedName(null), 2600);
    return () => window.clearTimeout(timer);
  }, [recentAddedName]);

  const handleAddToCart = (item: MenuItem) => {
    addItem(item);
    setRecentAddedName(item.name);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0F0B09] text-[#F5EFE6]">
      <Navbar cartCount={totalCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        <HeroSection
          onAddToCart={handleAddToCart}
          onUpdateQuantity={updateQuantity}
          getItemQuantity={getItemQuantity}
        />

        <MenuSection
          onAddToCart={handleAddToCart}
          onUpdateQuantity={updateQuantity}
          getItemQuantity={getItemQuantity}
          onOpenCart={() => setIsCartOpen(true)}
          cartCount={totalCount}
        />

        <AboutSection />

        <GallerySection />

        <ContactSection />
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={items}
        subtotal={subtotal}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onClearCart={clearCart}
      />

      {/* Non-intrusive Add-to-Cart feedback toast */}
      {recentAddedName && !isCartOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 max-w-sm rounded-xl bg-[#1D1612] border border-[#C89B6E]/40 px-4 py-3 shadow-lg flex items-center gap-3"
        >
          <ShoppingBag className="w-4 h-4 text-[#C89B6E] shrink-0" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-[#F5EFE6] truncate">
            Added <strong className="font-semibold">{recentAddedName}</strong>
          </p>
          <button
            type="button"
            onClick={() => {
              setRecentAddedName(null);
              setIsCartOpen(true);
            }}
            className="text-xs font-semibold text-[#E2B887] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            View Bag ({totalCount})
          </button>
        </div>
      )}
    </div>
  );
}
