// Имитация сервиса для работы с картами
export const mapService = {
  // Получение геолокации пользователя
  getCurrentLocation: (): Promise<{ lat: number; lng: number }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Имитация получения геолокации
        resolve({
          lat: 55.7558 + (Math.random() - 0.5) * 0.1,
          lng: 37.6173 + (Math.random() - 0.5) * 0.1
        });
      }, 1000);
    });
  },

  // Поиск объектов аренды поблизости
  searchRentalProperties: (location: { lat: number; lng: number }, radius: number) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const properties = [
          {
            id: '1',
            title: 'Квартира в центре',
            price: 2500,
            address: 'ул. Тверская, 15',
            location: { lat: location.lat + 0.01, lng: location.lng + 0.01 },
            image: 'https://via.placeholder.com/300x200'
          },
          {
            id: '2',
            title: 'Апартаменты с видом',
            price: 3500,
            address: 'Пресненская наб., 12',
            location: { lat: location.lat - 0.01, lng: location.lng - 0.01 },
            image: 'https://via.placeholder.com/300x200'
          }
        ];
        resolve(properties);
      }, 1500);
    });
  }
};