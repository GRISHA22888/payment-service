import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import { PaymentForm } from './components/PaymentForm/PaymentForm';
import { CardForm } from './components/CardForm/CardForm';
import { CardList } from './components/CardList/CardList';
import { PaymentHistory } from './components/PaymentHistory/PaymentHistory';
import styled from 'styled-components';

const AppContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
  background-color: #f5f5f5;
  min-height: 100vh;
`;

const Header = styled.h1`
  color: #2c3e50;
  text-align: center;
  margin-bottom: 30px;
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 10px;
`;

const Section = styled.section`
  background: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
`;

const SectionTitle = styled.h2`
  color: #2c3e50;
  margin-bottom: 15px;
`;

// Временный компонент вместо Map
const MapPlaceholder = styled.div`
  height: 200px;
  border: 2px dashed #ddd;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
  background: #f9f9f9;
`;

function App() {
  return (
    <Provider store={store}>
      <AppContainer>
        <Header>🏠 Rent & Pay - Система аренды и платежей</Header>
        
        <Section>
          <SectionTitle>🗺️ Карта объектов</SectionTitle>
          <MapPlaceholder>
            Компонент карты будет добавлен позже
          </MapPlaceholder>
        </Section>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <Section>
            <SectionTitle>💳 Управление картами</SectionTitle>
            <CardForm />
            <CardList />
          </Section>
          
          <Section>
            <SectionTitle>💰 Оплата аренды</SectionTitle>
            <PaymentForm />
          </Section>
        </div>

        <Section>
          <SectionTitle>📊 История платежей</SectionTitle>
          <PaymentHistory />
        </Section>
      </AppContainer>
    </Provider>
  );
}

export default App;