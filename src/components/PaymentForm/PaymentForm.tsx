import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { RootState } from '../../store';
import { processPaymentRequest, clearError } from '../../store/slices/paymentSlice';
import styled from 'styled-components';

const FormContainer = styled.div`
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  margin: 20px 0;
  max-width: 400px;
`;

const InputGroup = styled.div`
  margin-bottom: 15px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
`;

const Input = styled(Field)`
  width: 100%;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-sizing: border-box;
`;

const Select = styled(Field)`
  width: 100%;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-sizing: border-box;
`;

const ErrorText = styled.div`
  color: red;
  font-size: 12px;
  margin-top: 5px;
`;

const Button = styled.button`
  background-color: #28a745;
  color: white;
  padding: 12px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  width: 100%;
  font-size: 16px;
  font-weight: bold;
  
  &:disabled {
    background-color: #6c757d;
    cursor: not-allowed;
  }
  
  &:hover:not(:disabled) {
    background-color: #218838;
  }
`;

const validationSchema = Yup.object({
  amount: Yup.number()
    .required('Сумма обязательна')
    .min(1, 'Сумма должна быть не менее 1')
    .max(100000, 'Сумма слишком большая'),
  cardId: Yup.string().required('Пожалуйста, выберите карту'),
  currency: Yup.string().required('Валюта обязательна'),
});

export const PaymentForm: React.FC = () => {
  const dispatch = useDispatch();
  const { cards, loading, error } = useSelector((state: RootState) => state.payment);

  const handleSubmit = (values: { amount: number; cardId: string; currency: string }) => {
    dispatch(processPaymentRequest(values));
  };

  React.useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(clearError());
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, dispatch]);

  return (
    <FormContainer>
      <h3>Оплата аренды</h3>
      
      {error && (
        <div style={{ 
          color: 'red', 
          marginBottom: '10px', 
          padding: '10px', 
          backgroundColor: '#ffe6e6',
          borderRadius: '4px'
        }}>
          {error}
        </div>
      )}
      
      <Formik
        initialValues={{ amount: 0, cardId: '', currency: 'USD' }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isValid, dirty }) => (
          <Form>
            <InputGroup>
              <Label htmlFor="amount">Сумма:</Label>
              <Input type="number" id="amount" name="amount" min="1" step="0.01" />
              <ErrorMessage name="amount" component={ErrorText} />
            </InputGroup>

            <InputGroup>
              <Label htmlFor="cardId">Карта:</Label>
              <Select as="select" id="cardId" name="cardId">
                <option value="">Выберите карту</option>
                {cards.map(card => (
                  <option key={card.id} value={card.id}>
                    •••• {card.number.slice(-4)} - {card.holderName}
                  </option>
                ))}
              </Select>
              <ErrorMessage name="cardId" component={ErrorText} />
            </InputGroup>

            <InputGroup>
              <Label htmlFor="currency">Валюта:</Label>
              <Select as="select" id="currency" name="currency">
                <option value="USD">USD - Доллар США</option>
                <option value="EUR">EUR - Евро</option>
                <option value="RUB">RUB - Российский рубль</option>
              </Select>
              <ErrorMessage name="currency" component={ErrorText} />
            </InputGroup>

            <Button type="submit" disabled={loading || !isValid || !dirty || cards.length === 0}>
              {loading ? 'Обработка платежа...' : `Оплатить`}
            </Button>
            
            {cards.length === 0 && (
              <div style={{ 
                color: '#856404', 
                backgroundColor: '#fff3cd', 
                padding: '10px', 
                borderRadius: '4px',
                marginTop: '10px',
                fontSize: '14px'
              }}>
                Для оплаты необходимо сначала привязать карту
              </div>
            )}
          </Form>
        )}
      </Formik>
    </FormContainer>
  );
};