import React from 'react';
import styled from 'styled-components';

const MapContainer = styled.div`
  height: 400px;
  border: 2px solid #ddd;
  border-radius: 8px;
  margin: 20px 0;
  background: linear-gradient(45deg, #e3f2fd, #f3e5f5);
  display: flex;
  align-items: center;
  justify-content: center;
`;

const MapContent = styled.div`
  text-align: center;
  color: #666;
`;

export const Map: React.FC = () => {
  return (
    <MapContainer>
      <MapContent>
        <div style={{ fontSize: "24px", marginBottom: "10px" }}>🗺️</div>
        <h3>Карта объектов аренды</h3>
        <p>Здесь будет отображаться карта с доступными объектами</p>
        <div style={{ fontSize: "12px", marginTop: "10px" }}>
          (Интеграция с картами будет добавлена позже)
        </div>
      </MapContent>
    </MapContainer>
  );
};