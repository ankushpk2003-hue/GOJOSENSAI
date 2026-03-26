
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import DashboardHeader from '@/components/dashboard/header';
import StatsCards from '@/components/dashboard/stats-cards';
import TransactionFeed from '@/components/dashboard/transaction-feed';
import { mockTransactions, createRandomTransaction } from '@/lib/mock-data';
import type { Transaction } from '@/lib/types';
import AddTransactionForm from '@/components/dashboard/add-transaction-form';

// --- Mock AI Analysis ---
// This function simulates the response from the AI model.
const mockAnalyzeTransaction = (transaction: Omit<Transaction, 'id' | 'user' | 'status' | 'type'>) => {
  // Roughly 20% chance of a transaction being a mutation
  const isMutation = Math.random() < 0.2;

  if (isMutation) {
    const confidence = Math.random() * (0.99 - 0.85) + 0.85; // Confidence between 85% and 99%
    const reasons = [
      `Unusually high amount for the '${transaction.category}' category.`,
      `Transaction from a location (${transaction.location}) not typical for this user.`,
      `Spending pattern deviates significantly from the user's recent rhythm.`,
      `Rare purchase category for this user, combined with a high value.`,
    ];
    const reason = reasons[Math.floor(Math.random() * reasons.length)];
    
    return {
      isMutation: true,
      confidence,
      reason,
    };
  }

  return {
    isMutation: false,
    confidence: 1,
    reason: 'Transaction is consistent with user\'s spending habits.',
  };
};
// --- End of Mock AI Analysis ---


export default function DashboardPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    // Start with the initial mock data
    const sortedInitialTransactions = mockTransactions.sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
    setTransactions(sortedInitialTransactions);
  }, []);

  const handleAddTransaction = useCallback((newTransaction: Transaction) => {
    setTransactions(prevTransactions => [newTransaction, ...prevTransactions]);
  }, []);

  const analyzeAndAddTransaction = useCallback(async (transactionData: Omit<Transaction, 'id' | 'user' | 'status' | 'confidence' | 'reason' | 'type'>) => {
    const newTransactionBase = {
      userId: 'user-1', // Hardcoded for demo
      amount: transactionData.amount,
      location: transactionData.location,
      timestamp: new Date().toISOString(),
      category: transactionData.category,
    };

    // Use the mock analysis instead of calling the AI flow
    const analysisResult = mockAnalyzeTransaction(newTransactionBase);

    const newTransaction: Transaction = {
      id: `txn_${Date.now()}_${Math.random()}`,
      user: { name: 'Ankush PK', avatarFallback: 'AP' }, // Hardcoded for demo
      timestamp: new Date(),
      type: 'Debit', // Hardcoded for simplicity
      ...newTransactionBase,
      ...analysisResult,
      status: analysisResult.isMutation ? 'Mutation' : 'Healthy',
    };

    handleAddTransaction(newTransaction);
  }, [handleAddTransaction]);


  useEffect(() => {
    const interval = setInterval(() => {
      const randomTransaction = createRandomTransaction();
      analyzeAndAddTransaction({
        amount: randomTransaction.amount,
        location: randomTransaction.location,
        category: randomTransaction.category,
        timestamp: randomTransaction.timestamp,
      });
    }, 5000); // Add a new transaction every 5 seconds

    return () => clearInterval(interval); // Cleanup on component unmount
  }, [analyzeAndAddTransaction]);


  return (
    <div className="flex min-h-full flex-col bg-background">
      <DashboardHeader />
      <main className="flex-1 space-y-6 p-4 md:p-6">
        <StatsCards />
        <TransactionFeed transactions={transactions} />
      </main>
    </div>
  );
}
