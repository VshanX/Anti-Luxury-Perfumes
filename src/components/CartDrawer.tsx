import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useStore } from "./StoreContext";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { cart, cartCount, cartTotal, updateQuantity, removeFromCart } = useStore();
  const [checkoutStarted, setCheckoutStarted] = useState(false);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[65] bg-noir/50 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.aside className="fixed inset-y-0 right-0 flex h-screen max-h-screen w-full max-w-md flex-col overflow-y-auto bg-cream p-6 shadow-2xl" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-black/10 pb-5"><div><p className="font-accent text-sm italic text-rose-deep">Your edit</p><h2 className="font-display text-3xl text-ink">Shopping bag <span className="font-body text-sm text-ink-soft">({cartCount})</span></h2></div><button type="button" aria-label="Close shopping bag" onClick={onClose} className="text-2xl text-ink-soft hover:text-rose-deep">&times;</button></div>
            <div className="flex-1 overflow-y-auto py-5">
              {cart.length === 0 ? <div className="flex h-full flex-col items-center justify-center text-center"><p className="font-display text-2xl text-ink">Your bag is waiting.</p><p className="mt-2 max-w-xs text-sm text-ink-soft">Add a signature scent from the collection and it will appear here.</p><a href="#collection" onClick={onClose} className="mt-6 rounded-full bg-rose-deep px-5 py-2.5 text-sm text-white hover:bg-wine">Explore collection</a></div> : <div className="space-y-5">{cart.map(({ product, quantity }) => <div key={product.name} className="flex gap-4 border-b border-black/5 pb-5"><div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blush/60 to-cream-deep/60"><span className="font-display text-xs text-rose-deep">{product.name.split(" ")[0]}</span></div><div className="min-w-0 flex-1"><div className="flex justify-between gap-3"><p className="font-display text-lg text-ink">{product.name}</p><button type="button" onClick={() => removeFromCart(product.name)} aria-label={`Remove ${product.name}`} className="text-xs text-ink-soft hover:text-rose-deep">Remove</button></div><p className="mt-1 text-sm text-rose-deep">${product.price.toFixed(2)}</p><div className="mt-3 flex w-fit items-center rounded-full border border-black/10"><button type="button" onClick={() => updateQuantity(product.name, quantity - 1)} aria-label={`Decrease ${product.name} quantity`} className="h-7 w-7 text-ink-soft hover:text-rose-deep">-</button><span className="w-7 text-center text-xs text-ink">{quantity}</span><button type="button" onClick={() => updateQuantity(product.name, quantity + 1)} aria-label={`Increase ${product.name} quantity`} className="h-7 w-7 text-ink-soft hover:text-rose-deep">+</button></div></div></div>)}</div>}
            </div>
            <div className="border-t border-black/10 pt-5"><div className="flex justify-between text-sm text-ink-soft"><span>Subtotal</span><span className="font-medium text-ink">${cartTotal.toFixed(2)}</span></div><button type="button" disabled={cart.length === 0} onClick={() => setCheckoutStarted(true)} className="mt-4 w-full rounded-full bg-rose-deep py-3.5 text-sm font-medium text-white transition-colors hover:bg-wine disabled:cursor-not-allowed disabled:opacity-40">Checkout</button>{checkoutStarted && <p role="status" className="mt-3 text-center text-xs text-rose-deep">Checkout is ready to connect to your payment provider.</p>}<p className="mt-3 text-center text-xs text-ink-soft">Shipping and taxes calculated at checkout.</p></div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
