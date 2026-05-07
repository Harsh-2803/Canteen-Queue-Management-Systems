import { useEffect, useState } from 'react';
import SockJS from 'sockjs-client';
import { Stomp } from '@stomp/stompjs';

export const useOrderWebSocket = (orderId) => {
  const [order, setOrder] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!orderId) return;

    const socket = new SockJS('http://localhost:8080/ws');
    const stompClient = Stomp.over(() => socket);

    stompClient.connect({}, () => {
      setIsConnected(true);
      stompClient.subscribe(`/topic/order/${orderId}/status`, (message) => {
        const updatedOrder = JSON.parse(message.body);
        setOrder(updatedOrder);
      });
    }, (error) => {
      console.error('WebSocket connection error:', error);
      setIsConnected(false);
    });

    return () => {
      if (stompClient.connected) {
        stompClient.disconnect();
      }
    };
  }, [orderId]);

  return { order, isConnected };
};

export const useStallWebSocket = (stallId) => {
  const [newOrder, setNewOrder] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!stallId) return;

    const socket = new SockJS('http://localhost:8080/ws');
    const stompClient = Stomp.over(() => socket);

    stompClient.connect({}, () => {
      setIsConnected(true);
      stompClient.subscribe(`/topic/stall/${stallId}/orders`, (message) => {
        const order = JSON.parse(message.body);
        setNewOrder(order);
      });
    }, (error) => {
      console.error('WebSocket connection error:', error);
      setIsConnected(false);
    });

    return () => {
      if (stompClient.connected) {
        stompClient.disconnect();
      }
    };
  }, [stallId]);

  return { newOrder, isConnected };
};
