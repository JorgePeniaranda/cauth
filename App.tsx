import { QueryClientProvider } from '@tanstack/react-query';
import React from 'react';
import { queryClient } from './src/clients/query-client';
import { MainContent } from './src';

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MainContent />
    </QueryClientProvider>
  );
}
