import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { CartDTO } from '@/lib/cart/types';
import { EMPTY_CART } from '@/lib/cart/types';

async function parseError(response: Response) {
  const data = (await response.json().catch(() => null)) as { error?: string } | null;
  throw new Error(data?.error ?? 'ارتباط با سرور برقرار نشد.');
}

async function readCart(response: Response): Promise<CartDTO> {
  if (!response.ok) await parseError(response);
  const data = (await response.json()) as { cart: CartDTO };
  return data.cart;
}

export const fetchCart = createAsyncThunk<CartDTO>('cart/fetch', async () => {
  const response = await fetch('/api/cart', { cache: 'no-store' });
  return readCart(response);
});

export const addItem = createAsyncThunk<
  CartDTO,
  { optionId: string; quantity?: number }
>('cart/add', async ({ optionId, quantity = 1 }) => {
  const response = await fetch('/api/cart', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ optionId, quantity }),
  });
  return readCart(response);
});

export const changeItemQuantity = createAsyncThunk<
  CartDTO,
  { itemId: string; quantity: number }
>('cart/changeQuantity', async ({ itemId, quantity }) => {
  const response = await fetch(`/api/cart/items/${itemId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ quantity }),
  });
  return readCart(response);
});

export const removeItem = createAsyncThunk<CartDTO, { itemId: string }>(
  'cart/remove',
  async ({ itemId }) => {
    const response = await fetch(`/api/cart/items/${itemId}`, { method: 'DELETE' });
    return readCart(response);
  }
);

interface CartState {
  data: CartDTO;
  status: 'idle' | 'loading' | 'ready';
  error: string | null;
  hydrated: boolean;
  lastAddedOptionId: string | null;
  mutatingItemId: string | null;
}

const initialState: CartState = {
  data: EMPTY_CART,
  status: 'idle',
  error: null,
  hydrated: false,
  lastAddedOptionId: null,
  mutatingItemId: null,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    hydrateCart(state, action: { payload: CartDTO }) {
      state.data = action.payload;
      state.hydrated = true;
      state.status = 'ready';
    },
    clearCartError(state) {
      state.error = null;
    },
    clearLastAdded(state) {
      state.lastAddedOptionId = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.data = action.payload;
        state.status = 'ready';
        state.hydrated = true;
      })
      .addCase(fetchCart.rejected, (state) => {
        state.status = 'idle';
      })
      .addCase(addItem.pending, (state, action) => {
        state.error = null;
        state.lastAddedOptionId = action.meta.arg.optionId;
      })
      .addCase(addItem.fulfilled, (state, action) => {
        state.data = action.payload;
        state.hydrated = true;
      })
      .addCase(addItem.rejected, (state, action) => {
        state.error = action.error.message ?? 'افزودن به سبد خرید انجام نشد.';
        state.lastAddedOptionId = null;
      })
      .addCase(changeItemQuantity.pending, (state, action) => {
        state.error = null;
        state.mutatingItemId = action.meta.arg.itemId;
      })
      .addCase(changeItemQuantity.fulfilled, (state, action) => {
        state.data = action.payload;
        state.mutatingItemId = null;
      })
      .addCase(changeItemQuantity.rejected, (state, action) => {
        state.error = action.error.message ?? 'تغییر تعداد انجام نشد.';
        state.mutatingItemId = null;
      })
      .addCase(removeItem.pending, (state, action) => {
        state.error = null;
        state.mutatingItemId = action.meta.arg.itemId;
      })
      .addCase(removeItem.fulfilled, (state, action) => {
        state.data = action.payload;
        state.mutatingItemId = null;
      })
      .addCase(removeItem.rejected, (state, action) => {
        state.error = action.error.message ?? 'حذف قلم انجام نشد.';
        state.mutatingItemId = null;
      });
  },
});

export const { hydrateCart, clearCartError, clearLastAdded } = cartSlice.actions;
export default cartSlice.reducer;
