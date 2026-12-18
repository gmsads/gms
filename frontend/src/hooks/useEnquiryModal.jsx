import React, { createContext, useContext, useState, useCallback } from 'react';

const EnquiryModalContext = createContext(null);

export function EnquiryModalProvider({ children }) {
  const [modalState, setModalState] = useState({
    isOpen: false,
    defaultProduct: '',
    defaultCategory: ''
  });

  const openEnquiryModal = useCallback((productName = '', categoryName = '') => {
    setModalState({
      isOpen: true,
      defaultProduct: productName,
      defaultCategory: categoryName
    });
  }, []);

  const closeEnquiryModal = useCallback(() => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return (
    <EnquiryModalContext.Provider value={{ modalState, openEnquiryModal, closeEnquiryModal }}>
      {children}
    </EnquiryModalContext.Provider>
  );
}

export function useEnquiryModal() {
  const ctx = useContext(EnquiryModalContext);
  if (!ctx) {
    throw new Error('useEnquiryModal must be used within EnquiryModalProvider');
  }
  return ctx;
}
