import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Order, OrderStatus } from '../types';
import { formatPrice } from '../utils/format';
import { LucideIcon } from './LucideIcon';

export function AdminOrders() {
  const { orders, updateOrderStatus } = useApp();
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  const toggleExpandOrder = (id: string) => {
    setExpandedOrderId(expandedOrderId === id ? null : id);
  };

  // Math stats for orders
  const pendingOrdersCount = orders.filter(o => o.status === 'Kutilmoqda').length;
  const transitOrdersCount = orders.filter(o => o.status === 'Tashilmoqda').length;
  const completedOrdersCount = orders.filter(o => o.status === 'Yetkazildi').length;
  const totalSalesRevenue = orders
    .filter(o => o.status === 'Yetkazildi')
    .reduce((sum, o) => sum + o.totalPrice, 0);

  // Map status labels to beautiful styling colors
  const STATUS_CONFIGS: Record<OrderStatus, { text: string; bg: string; border: string }> = {
    Kutilmoqda: {
      text: 'text-amber-600 dark:text-amber-405',
      bg: 'bg-amber-50 dark:bg-amber-950/20',
      border: 'border-amber-200'
    },
    Tashilmoqda: {
      text: 'text-blue-600 dark:text-blue-405',
      bg: 'bg-blue-50 dark:bg-blue-950/20',
      border: 'border-blue-200'
    },
    Yetkazildi: {
      text: 'text-emerald-600 dark:text-emerald-405',
      bg: 'bg-emerald-50 dark:bg-emerald-950/20',
      border: 'border-emerald-200'
    },
    'Bekor qilindi': {
      text: 'text-rose-600 dark:text-rose-455',
      bg: 'bg-rose-50 dark:bg-rose-950/20',
      border: 'border-rose-200'
    }
  };

  return (
    <div className="space-y-6">
      {/* STATS BENTO ROW */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {/* Total Sales */}
        <div className="rounded-2.5xl border border-slate-100 bg-white p-5 shadow-xs dark:bg-slate-900/45 dark:border-slate-850">
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Tugallangan Savdo (Revenue)</span>
          <h4 className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400 mt-1.5 sm:text-lg">
            {formatPrice(totalSalesRevenue)}
          </h4>
        </div>
        {/* Pending */}
        <div className="rounded-2.5xl border border-slate-100 bg-white p-5 shadow-xs dark:bg-slate-900/45 dark:border-slate-850">
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Kutilmoqda</span>
          <h4 className="text-sm font-extrabold text-amber-500 mt-1.5 sm:text-lg">
            {pendingOrdersCount} ta xarid
          </h4>
        </div>
        {/* In transit */}
        <div className="rounded-2.5xl border border-slate-100 bg-white p-5 shadow-xs dark:bg-slate-900/45 dark:border-slate-850">
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Tashilmoqda (Yo'lda)</span>
          <h4 className="text-sm font-extrabold text-blue-550 dark:text-blue-400 mt-1.5 sm:text-lg">
            {transitOrdersCount} ta buyurtma
          </h4>
        </div>
        {/* Completed count */}
        <div className="rounded-2.5xl border border-slate-100 bg-white p-5 shadow-xs dark:bg-slate-900/45 dark:border-slate-850">
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Yetkazildi (Yopildi)</span>
          <h4 className="text-sm font-extrabold text-slate-900 mt-1.5 dark:text-slate-150 sm:text-lg">
            {completedOrdersCount} ta buyurtma
          </h4>
        </div>
      </div>

      {/* ORDERS ACCORDION LIST */}
      <div className="space-y-4">
        <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
          Buyurtmalar jurnali ({orders.length} ta)
        </h3>

        {orders.length > 0 ? (
          <div className="space-y-3">
            {orders.map((order) => {
              const isExpanded = expandedOrderId === order.id;
              const statusCfg = STATUS_CONFIGS[order.status] || STATUS_CONFIGS['Kutilmoqda'];

              return (
                <div
                  key={order.id}
                  id={`admin-order-box-${order.id}`}
                  className={`overflow-hidden rounded-2.5xl border bg-white shadow-xs transition-all dark:bg-slate-900/30 ${
                    isExpanded ? 'border-rose-200 dark:border-rose-950/40 shadow-sm' : 'border-slate-100 dark:border-slate-850'
                  }`}
                >
                  {/* Summary row header */}
                  <div
                    onClick={() => toggleExpandOrder(order.id)}
                    className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between cursor-pointer hover:bg-slate-50/40 transition-colors"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      {/* Code Badge */}
                      <span className="rounded-xl bg-slate-950 px-3 py-1.5 text-xs font-bold text-white font-mono uppercase">
                        {order.id}
                      </span>
                      
                      <div className="min-w-0">
                        <h4 className="truncate text-xs font-bold text-slate-900 dark:text-white">
                          {order.customerName}
                        </h4>
                        <p className="mt-0.5 text-xxs text-slate-405 font-mono">
                          {order.orderDate}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      {/* Price summary */}
                      <span className="text-xs font-extrabold text-rose-650 dark:text-rose-400">
                        {formatPrice(order.totalPrice)}
                      </span>

                      {/* Status select wrapper */}
                      <div className="flex items-center gap-3.5">
                        <span className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-xxs font-bold uppercase tracking-wider ${statusCfg.bg} ${statusCfg.text} ${statusCfg.border}`}>
                          {order.status}
                        </span>

                        <LucideIcon
                          name="ChevronRight"
                          className={`h-4.5 w-4.5 text-slate-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Expanded block */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 p-5 dark:bg-slate-950/30 space-y-5"
                      >
                        {/* CUSTOMER INFO AND STATUS ADJUST GRID */}
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                          <div className="space-y-3.5">
                            <h5 className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold">Xaridor Ma'lumotlari</h5>
                            <div className="rounded-2xl border bg-white p-4 dark:bg-slate-900/30 text-slate-700 dark:text-slate-350 space-y-2">
                              <p className="flex items-center gap-2 text-xs">
                                <LucideIcon name="User" className="h-4 w-4 text-slate-405" />
                                <span className="font-bold text-slate-850 dark:text-slate-100">{order.customerName}</span>
                              </p>
                              <p className="flex items-center gap-2 text-xs">
                                <LucideIcon name="Phone" className="h-4 w-4 text-slate-405" />
                                <span className="font-semibold font-mono">{order.customerPhone}</span>
                              </p>
                              <p className="flex items-start gap-2 text-xs">
                                <LucideIcon name="MapPin" className="h-4 w-4 text-slate-405 mt-0.5 shrink-0" />
                                <span className="font-medium leading-relaxed">{order.customerAddress}</span>
                              </p>
                              <p className="flex items-center gap-2 text-xs border-t pt-2 dark:border-slate-800">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">To'lov usuli:</span>
                                <span className="font-bold text-rose-600 dark:text-rose-400">{order.paymentMethod}</span>
                              </p>
                            </div>
                          </div>

                          <div className="space-y-3.5">
                            <h5 className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold">Holatni o'zgartirish (Status)</h5>
                            <div className="rounded-2xl border bg-white p-4 dark:bg-slate-900/30 space-y-2.5">
                              <p className="text-xxs text-slate-450 leading-relaxed">
                                Buyurtma qabul qilingandan yetkazilgunga qadar uning holatini o'zgartirib boring:
                              </p>
                              
                              <div className="grid grid-cols-2 gap-2">
                                {(['Kutilmoqda', 'Tashilmoqda', 'Yetkazildi', 'Bekor qilindi'] as OrderStatus[]).map((status) => {
                                  const isCurrent = order.status === status;
                                  return (
                                    <button
                                      key={status}
                                      onClick={() => updateOrderStatus(order.id, status)}
                                      className={`rounded-xl border py-2.5 text-xxs font-bold transition-all text-center cursor-pointer ${
                                        isCurrent
                                          ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                                          : 'bg-white border-slate-150 hover:bg-slate-50 text-slate-600 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400'
                                      }`}
                                    >
                                      {status}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* ORDERED GOODS / PRODUCT LINE ITEMS */}
                        <div className="space-y-3.5 pt-1">
                          <h5 className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold">Buyurtma Qilingan Tovar</h5>
                          <div className="rounded-2xl border bg-white dark:bg-slate-900/30 overflow-hidden divide-y divide-slate-100 dark:divide-slate-800/50">
                            {order.items.map((cartItem) => (
                              <div
                                key={cartItem.product.id}
                                className="flex items-center gap-3.5 p-4"
                              >
                                <img
                                  src={cartItem.product.image}
                                  alt={cartItem.product.name}
                                  className="h-10 w-10 shrink-0 rounded-lg object-cover border dark:border-slate-800"
                                />
                                <div className="min-w-0 flex-1">
                                  <span className="truncate text-xs font-bold text-slate-900 dark:text-white block">
                                    {cartItem.product.name}
                                  </span>
                                  <span className="text-[10px] text-slate-400 mt-0.5 font-medium block">
                                    {formatPrice(cartItem.product.price)} x {cartItem.quantity} ta
                                  </span>
                                </div>
                                <span className="font-extrabold text-xs text-slate-800 dark:text-slate-100">
                                  {formatPrice(cartItem.product.price * cartItem.quantity)}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center bg-white border border-slate-100 rounded-2.5xl dark:bg-slate-900/30 dark:border-slate-850">
            <LucideIcon name="FileText" className="h-10 w-10 text-slate-300 dark:text-slate-700 mb-3" />
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">
              Buyurtmalar hozircha yo'q
            </h4>
            <p className="text-xxs text-slate-500 mt-1 max-w-xs">
              Mijozlar buyurtmalarni rasmiylashtirishi bilan bu yerda real vaqtda aks etadi.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
export default AdminOrders;
