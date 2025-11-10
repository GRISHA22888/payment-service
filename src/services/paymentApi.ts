import { Card, Payment } from '../types/payment';

// Имитация API - в реальном проекте здесь будут настоящие HTTP-запросы
export const paymentApi = {
  addCard: async (cardData: Omit<Card, 'id'>): Promise<Card> => {
    // Имитация задержки сети
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      ...cardData,
      id: Date.now().toString(),
    };
  },

  processPayment: async (paymentData: {
    amount: number;
    cardId: string;
    currency: string;
  }): Promise<Payment> => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Имитация успешного платежа (в реальности здесь может быть ошибка)
    const isSuccess = Math.random() > 0.2; // 80% успешных платежей
    
    if (!isSuccess) {
      throw new Error('Payment processing failed');
    }

    return {
      id: Date.now().toString(),
      ...paymentData,
      status: 'success',
      timestamp: new Date().toISOString(), // Исправлено: toISOString() вместо new Date()
    };
  },
};