

import React, { createContext, useContext, useReducer } from 'react';

const BookingContext = createContext();

const initialState = {
  bookings: [],
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_BOOKINGS':
      return { ...state, bookings: action.payload };
    case 'ADD_BOOKING':
      return { ...state, bookings: [action.payload, ...state.bookings] };
    default:
      return state;
  }
}

export function BookingProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const value = {
    bookings: state.bookings,
    setBookings: (list) => dispatch({ type: 'SET_BOOKINGS', payload: list }),
    addBooking: (booking) => dispatch({ type: 'ADD_BOOKING', payload: booking }),
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  return useContext(BookingContext);
}
