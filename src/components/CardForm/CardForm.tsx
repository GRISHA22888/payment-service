import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { RootState } from '../../store';
import { addCardRequest, clearError } from '../../store/slices/paymentSlice';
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

const ErrorText = styled.div`
  color: red;
  font-size: 12px;
  margin-top: 5px;
`;

const Button = styled.button`
  background-color: #007bff;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  width: 100%;
  
  &:disabled {
    background-color: #6c757d;
    cursor: not-allowed;
  }
  
  &:hover:not(:disabled) {
    background-color: #0056b3;
  }
`;

const cardValidationSchema = Yup.object({
  holderName: Yup.string()
    .required('Имя владельца обязательно')
    .min(2, 'Имя должно содержать минимум 2 символа'),
  number: Yup.string()
    .matches(/^\d{16}$/, 'Номер карты должен содержать 16 цифр')
    .required('Номер карты обязателен'),
  expiry: Yup.string()
    .matches(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Формат: ММ/ГГ')
    .required('Срок действия обязателен'),
  cvv: Yup.string()
    .matches(/^\d{3,4}$/, 'CVV должен содержать 3-4 цифры')
    .required('CVV обязателен'),
});

export const CardForm: React.FC = () => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state: RootState) => state.payment);

  const handleSubmit = (values: {
    number: string;
    expiry: string;
    cvv: string;
    holderName: string;
  }) => {
    dispatch(addCardRequest(values));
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
      <h3>Привязка карты</h3>
      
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
        initialValues={{
          number: '',
          expiry: '',
          cvv: '',
          holderName: '',
        }}
        validationSchema={cardValidationSchema}
        onSubmit={(values, { resetForm }) => {
          handleSubmit(values);
          resetForm();
        }}
      >
        {({ isValid, dirty }) => (
          <Form>
            <InputGroup>
              <Label htmlFor="holderName">Имя владельца:</Label>
              <Input type="text" id="holderName" name="holderName" placeholder="IVAN IVANOV" />
              <ErrorMessage name="holderName" component={ErrorText} />
            </InputGroup>

            <InputGroup>
              <Label htmlFor="number">Номер карты:</Label>
              <Input type="text" id="number" name="number" placeholder="1234567890123456" />
              <ErrorMessage name="number" component={ErrorText} />
            </InputGroup>

            <InputGroup>
              <Label htmlFor="expiry">Срок действия:</Label>
              <Input type="text" id="expiry" name="expiry" placeholder="ММ/ГГ" />
              <ErrorMessage name="expiry" component={ErrorText} />
            </InputGroup>

            <InputGroup>
              <Label htmlFor="cvv">CVV:</Label>
              <Input type="text" id="cvv" name="cvv" placeholder="123" />
              <ErrorMessage name="cvv" component={ErrorText} />
            </InputGroup>

            <Button type="submit" disabled={!isValid || !dirty || loading}>
              {loading ? 'Добавление...' : 'Привязать карту'}
            </Button>
          </Form>
        )}
      </Formik>
    </FormContainer>
  );
};