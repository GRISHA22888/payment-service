import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PaymentState, Card, Payment } from '../../types/payment';

const initialState: PaymentState = {
  cards: [],
  payments: [],
  loading: false,
  error: null,
};

const paymentSlice = createSlice({
  name: 'payment',
  initialState,
  reducers: {
    // Cards
    addCardRequest: (state, action: PayloadAction<Omit<Card, 'id'>>) => {
      state.loading = true;
      state.error = null;
    },
    addCardSuccess: (state, action: PayloadAction<Card>) => {
      state.loading = false;
      state.cards.push(action.payload);
    },
    removeCard: (state, action: PayloadAction<string>) => {
      state.cards = state.cards.filter(card => card.id !== action.payload);
    },
    
    // Payments
    processPaymentRequest: (state, action: PayloadAction<{
      amount: number;
      cardId: string;
      currency: string;
    }>) => {
      state.loading = true;
      state.error = null;
    },
    processPaymentSuccess: (state, action: PayloadAction<Payment>) => {
      state.loading = false;
      state.payments.push(action.payload);
    },
    
    // Common
    requestFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  addCardRequest,
  addCardSuccess,
  removeCard,
  processPaymentRequest,
  processPaymentSuccess,
  requestFailure,
  clearError,
} = paymentSlice.actions;

export default paymentSlice.reducer;