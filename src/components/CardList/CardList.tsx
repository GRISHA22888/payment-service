import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { removeCard } from '../../store/slices/paymentSlice';
import styled from 'styled-components';

const CardContainer = styled.div`
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px;
  margin: 10px 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #f9f9f9;
`;

const CardInfo = styled.div`
  font-size: 14px;
`;

const CardNumber = styled.div`
  font-weight: bold;
  margin-bottom: 5px;
`;

const CardDetails = styled.div`
  color: #666;
  font-size: 12px;
`;

const RemoveButton = styled.button`
  background-color: #dc3545;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
  
  &:hover {
    background-color: #c82333;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  color: #666;
  padding: 20px;
  border: 2px dashed #ddd;
  border-radius: 8px;
  margin: 10px 0;
`;

export const CardList: React.FC = () => {
  const { cards } = useSelector((state: RootState) => state.payment);
  const dispatch = useDispatch();

  const handleRemoveCard = (cardId: string) => {
    if (window.confirm('Вы уверены, что хотите удалить эту карту?')) {
      dispatch(removeCard(cardId));
    }
  };

  if (cards.length === 0) {
    return (
      <EmptyState>
        Нет привязанных карт
        <div style={{ fontSize: '12px', marginTop: '5px' }}>
          Добавьте карту используя форму выше
        </div>
      </EmptyState>
    );
  }

  return (
    <div>
      {cards.map(card => (
        <CardContainer key={card.id}>
          <CardInfo>
            <CardNumber>•••• {card.number.slice(-4)}</CardNumber>
            <CardDetails>
              {card.holderName} | Expires: {card.expiry}
            </CardDetails>
          </CardInfo>
          <RemoveButton onClick={() => handleRemoveCard(card.id)}>
            Удалить
          </RemoveButton>
        </CardContainer>
      ))}
    </div>
  );
};