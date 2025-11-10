import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import styled from 'styled-components';

const PaymentContainer = styled.div`
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px;
  margin: 10px 0;
  background-color: #f9f9f9;
`;

const PaymentInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const PaymentDetails = styled.div`
  flex: 1;
`;

const Amount = styled.div`
  font-size: 18px;
  font-weight: bold;
  color: #333;
`;

const DateText = styled.div`  // Изменили название с Date на DateText
  color: #666;
  font-size: 12px;
  margin-top: 5px;
`;

const Status = styled.span<{ status: string }>`
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: bold;
  color: white;
  background-color: ${props => 
    props.status === 'success' ? '#28a745' : 
    props.status === 'pending' ? '#ffc107' : '#dc3545'};
`;

const EmptyState = styled.div`
  text-align: center;
  color: #666;
  padding: 20px;
  border: 2px dashed #ddd;
  border-radius: 8px;
  margin: 10px 0;
`;

export const PaymentHistory: React.FC = () => {
  const { payments } = useSelector((state: RootState) => state.payment);

  if (payments.length === 0) {
    return (
      <EmptyState>
        Нет истории платежей
        <div style={{ fontSize: '12px', marginTop: '5px' }}>
          Совершенные платежи появятся здесь
        </div>
      </EmptyState>
    );
  }

  return (
    <div>
      {payments.slice().reverse().map(payment => (
        <PaymentContainer key={payment.id}>
          <PaymentInfo>
            <PaymentDetails>
              <Amount>
                {payment.amount} {payment.currency}
              </Amount>
              <DateText>  {/* Используем DateText вместо Date */}
                {new Date(payment.timestamp).toLocaleString('ru-RU')}
              </DateText>
            </PaymentDetails>
            <Status status={payment.status}>
              {payment.status === 'success' ? 'Успешно' : 
               payment.status === 'pending' ? 'В обработке' : 'Ошибка'}
            </Status>
          </PaymentInfo>
        </PaymentContainer>
      ))}
    </div>
  );
};