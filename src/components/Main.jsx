import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { BankContext } from '../context/BankContext.jsx';
import AccountCard from './AccountCard.jsx';
export default function Main() {
  const { accounts } = useContext(BankContext);
  return <main className="wrap"><div className="section-heading"><h2>Customer accounts</h2><Link className="action" to="/add-account">+ Add account</Link></div><div className="grid">{accounts.map(account => <AccountCard key={account.id} account={account}/>)}</div>{accounts.length === 0 && <p>No accounts yet. Add one to get started.</p>}</main>;
}
