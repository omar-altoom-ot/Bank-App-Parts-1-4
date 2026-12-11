import React, { useContext } from 'react';
import { BankContext } from '../context/BankContext.jsx';
import AccountForm from '../components/AccountForm.jsx';
export default function AddAccount() {
  const { numberOfAccounts } = useContext(BankContext);
  return <main className="wrap"><p className="muted">Currently managing {numberOfAccounts} accounts.</p><AccountForm /></main>;
}
