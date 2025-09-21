// src/hooks/useSocket.ts
import { useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

export function useSocket(onInit?: (missions:any[]) => void, onUpdate?: (mission:any) => void) {
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    const socket = io(SOCKET_URL, { transports: ['websocket', 'polling'] });
    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('connected to socket', socket.id);
    });

    socket.on('missions:init', (missions) => {
      if (onInit) onInit(missions);
    });

    socket.on('mission:update', (mission) => {
      if (onUpdate) onUpdate(mission);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return socketRef;
}
