'use client';

import React, { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import TransactionItem from './transaction-item';
import type { Transaction } from '@/lib/types';
import { ScrollArea } from '../ui/scroll-area';

type TransactionFeedProps = {
  transactions?: Transaction[];
};

export default function TransactionFeed({ transactions = [] }: TransactionFeedProps) {
  const [latestTransactionId, setLatestTransactionId] = useState<string | null>(null);

  useEffect(() => {
    if (transactions.length > 0 && transactions[0].id !== latestTransactionId) {
      setLatestTransactionId(transactions[0].id);
    }
  }, [transactions, latestTransactionId]);

  return (
    <Card className="h-[600px] flex flex-col">
      <CardHeader>
        <CardTitle>Network Health</CardTitle>
        <CardDescription>
          A real-time feed of all transactions. Mutations are highlighted.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow p-0">
        <ScrollArea className="h-full">
            <div className="divide-y divide-border">
              {transactions.map((transaction) => (
                <TransactionItem 
                  key={transaction.id} 
                  transaction={transaction} 
                  isNew={transaction.id === latestTransactionId && transactions.length > 10} 
                />
              ))}
            </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
