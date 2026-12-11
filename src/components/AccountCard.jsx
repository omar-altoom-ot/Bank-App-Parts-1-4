import React, { useContext } from 'react';
import { BankContext } from '../context/BankContext.jsx';
export default function AccountCard({ account }) {
  const { deleteAccount } = useContext(BankContext);
  return <article className="card"><span className="badge">{account.accountType}</span><h3>{account.customerName}</h3><p>Account number</p><strong className="number">{account.accountNumber}</strong><button className="delete" onClick={() => deleteAccount(account.id)}>Delete account</button></article>;
}
