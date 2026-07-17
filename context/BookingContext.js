"use client";
import React, { createContext, useContext, useState } from 'react';

const BookingContext = createContext();

export function BookingProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [serviceName, setServiceName] = useState('');

  const openBooking = (name = '') => {
    setServiceName(name);
    setIsOpen(true);
  };

  const closeBooking = () => {
    setIsOpen(false);
    setServiceName('');
  };

  return (
    <BookingContext.Provider value={{ isOpen, serviceName, openBooking, closeBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export const useBooking = () => useContext(BookingContext);
