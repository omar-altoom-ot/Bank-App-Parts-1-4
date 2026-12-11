import React, { createContext, useState, useEffect } from 'react';

export const BankContext = createContext(null);
const initState = {
  accounts: [
    { id: 1, customerName: 'Israa Othman', accountNumber: '123456', accountType: 'Savings' },
    { id: 2, customerName: 'Ahmad Zahran', accountNumber: '987654', accountType: 'Student accounts' },
    { id: 3, customerName: 'Sara Ali', accountNumber: '345678', accountType: 'Current' },
    { id: 4, customerName: 'Omar Khaled', accountNumber: '456789', accountType: 'Savings' }
  ],
  numberOfAccounts: 4
};
export function BankProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('bank-app'));
      if (Array.isArray(saved?.accounts)) return { accounts: saved.accounts, numberOfAccounts: saved.accounts.length };
    } catch { /* Use initial data if storage is unavailable. */ }
    return initState;
  });
  useEffect(() => {
    try { localStorage.setItem('bank-app', JSON.stringify(state)); } catch { /* Storage may be disabled. */ }
  }, [state]);
  function addAccount(account) {
    setState(previous => {
      if (previous.accounts.some(a => a.accountNumber === account.accountNumber)) return previous;
      const accounts = [...previous.accounts, { ...account, id: Math.max(0, ...previous.accounts.map(a => Number(a.id) || 0)) + 1 }];
      return { accounts, numberOfAccounts: accounts.length };
    });
  }
  function deleteAccount(id) {
    setState(previous => {
      const accounts = previous.accounts.filter(account => account.id !== id);
      return { accounts, numberOfAccounts: accounts.length };
    });
  }
  return (
    <BankContext.Provider value={{ ...state, addAccount, deleteAccount }}>
      {children}
    </BankContext.Provider>
  );
}
