import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/hooks/use-language';
import { Trash2, Plus, Minus, ClipboardList, AlertCircle } from 'lucide-react';

export default function OrderPage({ orderState }: { orderState: any }) {
  const { t } = useLanguage();
  const { order, updateQuantity, clearOrder } = orderState;
  const [showConfirm, setShowConfirm] = useState(false);

  const groupedOrder = order.reduce((acc: any, item: any) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  if (order.length === 0) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center space-y-6 bg-cream" data-testid="order-page-empty">
        <div className="w-24 h-24 bg-gold/10 rounded-full flex items-center justify-center text-gold">
          <ClipboardList className="w-12 h-12" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-serif text-burgundy">{t('myOrder')}</h2>
          <p className="text-stone">{t('emptyOrder')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 px-6 max-w-2xl mx-auto pb-40 bg-cream min-h-screen" data-testid="order-page">
      <div className="flex justify-between items-end mb-12 gap-4">
        <h1 className="text-4xl font-serif text-burgundy">{t('myOrder')}</h1>
        <button
          onClick={() => setShowConfirm(true)}
          data-testid="button-clear-order"
          className="text-stone/40 hover:text-red-500 transition-colors flex items-center gap-2 text-sm font-bold uppercase tracking-widest"
        >
          <Trash2 className="w-4 h-4" /> {t('clear')}
        </button>
      </div>

      <div className="space-y-12">
        {Object.entries(groupedOrder).map(([category, items]: [string, any]) => (
          <div key={category} className="space-y-6">
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold whitespace-nowrap">{category}</span>
              <div className="h-px w-full bg-gold/20" />
            </div>

            <div className="space-y-4">
              {items.map((item: any) => (
                <motion.div
                  layout
                  key={item.id}
                  data-testid={`order-item-${item.id}`}
                  className="flex items-center justify-between gap-4 p-4 bg-white rounded-2xl border border-gold/5 shadow-sm"
                >
                  <span className="text-lg font-medium text-charcoal">{item.name}</span>

                  <div className="flex items-center gap-4 bg-cream rounded-full p-1 border border-gold/10">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      data-testid={`button-decrease-${item.id}`}
                      className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-burgundy shadow-sm transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-6 text-center font-bold text-burgundy" data-testid={`text-quantity-${item.id}`}>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      data-testid={`button-increase-${item.id}`}
                      className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-burgundy shadow-sm transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 p-6 bg-gold/5 rounded-3xl border border-gold/20 flex items-start gap-4">
        <AlertCircle className="w-6 h-6 text-gold flex-shrink-0" />
        <p className="text-sm text-stone leading-relaxed">
          {t('showToWaiter')}
          {t('showToWaiterEn') && (
            <>
              <br />
              <span className="italic opacity-60">{t('showToWaiterEn')}</span>
            </>
          )}
        </p>
      </div>

      <AnimatePresence>
        {showConfirm && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowConfirm(false)}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative bg-white p-8 rounded-[2rem] shadow-2xl max-w-sm w-full text-center space-y-6"
              data-testid="modal-confirm-clear"
            >
              <h3 className="text-xl font-serif text-burgundy">{t('confirmClear')}</h3>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowConfirm(false)}
                  data-testid="button-cancel-clear"
                  className="flex-1 py-3 rounded-xl border border-stone/20 text-stone font-medium"
                >
                  {t('cancel')}
                </button>
                <button
                  onClick={() => {
                    clearOrder();
                    setShowConfirm(false);
                  }}
                  data-testid="button-confirm-clear"
                  className="flex-1 py-3 rounded-xl bg-red-500 text-white font-medium"
                >
                  {t('clear')}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
