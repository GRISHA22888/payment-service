export interface Card {
  id: string;
  number: string;
  expiry: string;
  cvv: string;
  holderName: string;
}

export interface Payment {
  id: string;
  amount: number;
  currency: string;
  status: 'pending' | 'success' | 'failed';
  cardId: string;
  timestamp: string; // Изменили с Date на string для сериализации
}

export interface PaymentState {
  cards: Card[];
  payments: Payment[];
  loading: boolean;
  error: string | null;
}