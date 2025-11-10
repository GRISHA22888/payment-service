import { call, put, takeEvery } from 'redux-saga/effects';
import { PayloadAction } from '@reduxjs/toolkit';
import {
  addCardRequest,
  addCardSuccess,
  processPaymentRequest,
  processPaymentSuccess,
  requestFailure,
} from '../slices/paymentSlice';
import { Card, Payment } from '../../types/payment';
import { paymentApi } from '../../services/paymentApi';

// Сага для добавления карты
function* addCardSaga(action: PayloadAction<Omit<Card, 'id'>>) {
  try {
    const newCard: Card = yield call(paymentApi.addCard, action.payload);
    yield put(addCardSuccess(newCard));
  } catch (error) {
    yield put(requestFailure(error instanceof Error ? error.message : 'Unknown error'));
  }
}

// Сага для обработки платежа
function* processPaymentSaga(action: PayloadAction<{
  amount: number;
  cardId: string;
  currency: string;
}>) {
  try {
    const payment: Payment = yield call(paymentApi.processPayment, action.payload);
    yield put(processPaymentSuccess(payment));
  } catch (error) {
    yield put(requestFailure(error instanceof Error ? error.message : 'Payment failed'));
  }
}

// Вотчер-сага
export function* paymentSaga() {
  yield takeEvery(addCardRequest.type, addCardSaga);
  yield takeEvery(processPaymentRequest.type, processPaymentSaga);
}