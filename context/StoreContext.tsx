'use client';

import React, {
  createContext,
  useContext,
  useCallback,
  useMemo,
  useSyncExternalStore,
} from 'react';
import { PRODUCTS, SHIPPING_FEE, getProductVariantDetails } from '@/lib/catalog';

export interface CartItem {
  variantKey: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  weightId?: '500g' | '1000g';
  weightLabel: string;
  shortWeightLabel: string;
  unitPrice: number;
  qty: number;
}

export type OrderStatusStep = 1 | 2 | 3 | 4;

export interface OrderRecord {
  id: string;
  displayId: string;
  statusLabel: string;
  activeStep: OrderStatusStep;
  steps: {
    label: string;
    date: string;
  }[];
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  phone: string;
  createdAt: string;
}

interface PersistedState {
  cart: CartItem[];
  verifiedPhone: string;
  isPhoneVerified: boolean;
  orders: OrderRecord[];
}

const DEFAULT_CART: CartItem[] = [
  {
    variantKey: 'honey:500g',
    productId: 'honey',
    slug: 'honey',
    name: 'عسل طبیعی',
    image: PRODUCTS[0].image,
    weightId: '500g',
    weightLabel: 'وزن: نیم کیلو (۵۰۰ گرم)',
    shortWeightLabel: '۵۰۰ گرم',
    unitPrice: 480000,
    qty: 1,
  },
  {
    variantKey: 'sweets:pack',
    productId: 'sweets',
    slug: 'sweets',
    name: 'شیرینی خوانساری',
    image: PRODUCTS[1].image,
    weightLabel: 'بسته ۴۰۰ گرمی',
    shortWeightLabel: '۴۰۰ گرم',
    unitPrice: 320000,
    qty: 1,
  },
];

export const DEMO_ORDER: OrderRecord = {
  id: 'HK-140382',
  displayId: 'HK-۱۴۰۳۸۲',
  statusLabel: 'ارسال شده',
  activeStep: 3,
  steps: [
    { label: 'ثبت سفارش', date: '۱ اردیبهشت' },
    { label: 'آماده‌سازی', date: '۲ اردیبهشت' },
    { label: 'ارسال شده', date: '۴ اردیبهشت' },
    { label: 'تحویل نهایی', date: '—' },
  ],
  items: DEFAULT_CART,
  subtotal: 800000,
  shipping: SHIPPING_FEE,
  total: 845000,
  phone: '09123456789',
  createdAt: '۱۴۰۴/۰۲/۰۴',
};

const SERVER_SNAPSHOT: PersistedState = {
  cart: DEFAULT_CART,
  verifiedPhone: '09123456789',
  isPhoneVerified: false,
  orders: [DEMO_ORDER],
};

const STORAGE_KEY = 'hamakala_store_v1';

let clientInitialized = false;
let clientState: PersistedState = SERVER_SNAPSHOT;
const listeners = new Set<() => void>();

function readFromStorage(): PersistedState {
  if (typeof window === 'undefined') return SERVER_SNAPSHOT;
  if (clientInitialized) return clientState;
  clientInitialized = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      clientState = {
        cart: Array.isArray(parsed.cart) ? parsed.cart : DEFAULT_CART,
        verifiedPhone:
          typeof parsed.verifiedPhone === 'string'
            ? parsed.verifiedPhone
            : '09123456789',
        isPhoneVerified: Boolean(parsed.isPhoneVerified),
        orders:
          Array.isArray(parsed.orders) && parsed.orders.length > 0
            ? parsed.orders
            : [DEMO_ORDER],
      };
    }
  } catch {
    clientState = SERVER_SNAPSHOT;
  }
  return clientState;
}

function updateStore(updater: (prev: PersistedState) => PersistedState) {
  const prev = readFromStorage();
  clientState = updater(prev);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(clientState));
  } catch {
    // Ignore storage write failures
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      clientInitialized = false;
      readFromStorage();
      listener();
    }
  };
  window.addEventListener('storage', handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', handleStorage);
  };
}

function getSnapshot() {
  return readFromStorage();
}

function getServerSnapshot() {
  return SERVER_SNAPSHOT;
}

function normalizeOrderId(raw: string): string {
  const persian = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const arabic = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  let out = raw.trim().replace(/^#/, '').toUpperCase();
  persian.forEach((d, i) => {
    out = out.replaceAll(d, String(i));
  });
  arabic.forEach((d, i) => {
    out = out.replaceAll(d, String(i));
  });
  return out;
}

interface StoreContextValue {
  cart: CartItem[];
  totalItems: number;
  subtotal: number;
  shipping: number;
  totalPayable: number;
  verifiedPhone: string;
  isPhoneVerified: boolean;
  orders: OrderRecord[];
  addToCart: (
    productId: string,
    weightId?: '500g' | '1000g',
    qty?: number
  ) => void;
  updateItemQty: (variantKey: string, delta: number) => void;
  removeItem: (variantKey: string) => void;
  clearCart: () => void;
  setVerifiedPhone: (phone: string) => void;
  placeOrder: () => OrderRecord;
  findOrder: (query: string) => OrderRecord | undefined;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setVerifiedPhone = useCallback((phone: string) => {
    updateStore((prev) => ({
      ...prev,
      verifiedPhone: phone,
      isPhoneVerified: true,
    }));
  }, []);

  const addToCart = useCallback(
    (productId: string, weightId?: '500g' | '1000g', qty = 1) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return;
      const details = getProductVariantDetails(product, weightId);

      updateStore((prev) => {
        const existingIndex = prev.cart.findIndex(
          (item) => item.variantKey === details.variantKey
        );
        let nextCart: CartItem[];
        if (existingIndex >= 0) {
          nextCart = [...prev.cart];
          nextCart[existingIndex] = {
            ...nextCart[existingIndex],
            qty: nextCart[existingIndex].qty + qty,
          };
        } else {
          nextCart = [
            ...prev.cart,
            {
              variantKey: details.variantKey,
              productId: product.id,
              slug: product.slug,
              name: product.name,
              image: product.image,
              weightId: product.weighted ? weightId ?? '500g' : undefined,
              weightLabel: details.weightLabel,
              shortWeightLabel: details.shortWeightLabel,
              unitPrice: details.unitPrice,
              qty,
            },
          ];
        }
        return { ...prev, cart: nextCart };
      });
    },
    []
  );

  const updateItemQty = useCallback((variantKey: string, delta: number) => {
    updateStore((prev) => ({
      ...prev,
      cart: prev.cart.map((item) =>
        item.variantKey === variantKey
          ? { ...item, qty: Math.max(1, item.qty + delta) }
          : item
      ),
    }));
  }, []);

  const removeItem = useCallback((variantKey: string) => {
    updateStore((prev) => ({
      ...prev,
      cart: prev.cart.filter((item) => item.variantKey !== variantKey),
    }));
  }, []);

  const clearCart = useCallback(() => {
    updateStore((prev) => ({ ...prev, cart: [] }));
  }, []);

  const totalItems = useMemo(
    () => state.cart.reduce((acc, item) => acc + item.qty, 0),
    [state.cart]
  );

  const subtotal = useMemo(
    () => state.cart.reduce((acc, item) => acc + item.qty * item.unitPrice, 0),
    [state.cart]
  );

  const shipping = subtotal > 0 ? SHIPPING_FEE : 0;
  const totalPayable = subtotal + shipping;

  const placeOrder = useCallback(() => {
    const current = readFromStorage();
    const itemsToSave = current.cart.length > 0 ? current.cart : DEFAULT_CART;
    const sub = itemsToSave.reduce(
      (acc, item) => acc + item.qty * item.unitPrice,
      0
    );
    const ship = sub > 0 ? SHIPPING_FEE : 0;
    const randomNum = 140383 + current.orders.length;
    const id = `HK-${randomNum}`;
    const faNum = String(randomNum)
      .split('')
      .map((d) => ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'][Number(d)])
      .join('');

    const newOrder: OrderRecord = {
      id,
      displayId: `HK-${faNum}`,
      statusLabel: 'در حال آماده‌سازی',
      activeStep: 2,
      steps: [
        { label: 'ثبت سفارش', date: 'امروز' },
        { label: 'آماده‌سازی', date: 'امروز' },
        { label: 'ارسال شده', date: 'به‌زودی' },
        { label: 'تحویل نهایی', date: '—' },
      ],
      items: itemsToSave,
      subtotal: sub,
      shipping: ship,
      total: sub + ship,
      phone: current.verifiedPhone,
      createdAt: 'امروز',
    };

    updateStore((prev) => ({
      ...prev,
      orders: [newOrder, ...prev.orders],
      cart: [],
    }));

    return newOrder;
  }, []);

  const findOrder = useCallback(
    (query: string) => {
      const normalized = normalizeOrderId(query);
      if (!normalized) return state.orders[0] ?? DEMO_ORDER;
      return state.orders.find((o) => normalizeOrderId(o.id) === normalized);
    },
    [state.orders]
  );

  const value = useMemo(
    () => ({
      cart: state.cart,
      totalItems,
      subtotal,
      shipping,
      totalPayable,
      verifiedPhone: state.verifiedPhone,
      isPhoneVerified: state.isPhoneVerified,
      orders: state.orders,
      addToCart,
      updateItemQty,
      removeItem,
      clearCart,
      setVerifiedPhone,
      placeOrder,
      findOrder,
    }),
    [
      state.cart,
      state.verifiedPhone,
      state.isPhoneVerified,
      state.orders,
      totalItems,
      subtotal,
      shipping,
      totalPayable,
      addToCart,
      updateItemQty,
      removeItem,
      clearCart,
      setVerifiedPhone,
      placeOrder,
      findOrder,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
