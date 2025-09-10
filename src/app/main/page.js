'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Tabs, Stack, Spinner, Center } from '@chakra-ui/react';
import { GrTransaction, GrAnalytics } from 'react-icons/gr';
import { GiCash } from 'react-icons/gi';
import { LuSettings } from 'react-icons/lu';
import { CategoriesProvider } from '../context/contextProvider';
import './style.css';

import TransactionList from '../transaction/List';
const BudgetList = dynamic(() => import('../budget/List'), {
  ssr: false,
});
const Charts = dynamic(() => import('../stat/statCharts'), {
  ssr: false,
});
import Dashboard from '../dashboard/summary';

const Main = () => {
  const [value, setValue] = useState('dashboard');
  const [loading, setLoading] = useState(true);

  // Set loading to false once the component is mounted
  useEffect(() => {
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <Center h="100vh">
        <Spinner size="xl" />
      </Center>
    );
  }

  return (
    <CategoriesProvider>
      <Stack>
        <Tabs.Root
          value={value}
          onValueChange={(e) => setValue(e.value)}
          variant="outline"
          width={{ base: '100%', md: 'auto' }}
        >
          <Tabs.List>
            <Tabs.Trigger value="dashboard">
              <GrTransaction />
              Dashboard
            </Tabs.Trigger>
            <Tabs.Trigger value="transaction">
              <GrTransaction />
              Transaction
            </Tabs.Trigger>
            <Tabs.Trigger value="budget">
              <GiCash />
              Budget
            </Tabs.Trigger>
            <Tabs.Trigger value="stat">
              <GrAnalytics />
              Stat.
            </Tabs.Trigger>
            <Tabs.Trigger value="report">Reports</Tabs.Trigger>
            <Tabs.Trigger value="settings">
              <LuSettings />
              Settings
            </Tabs.Trigger>
          </Tabs.List>

          <Tabs.Content value="dashboard">
            <Dashboard />
          </Tabs.Content>
          <Tabs.Content value="transaction">
            <TransactionList />
          </Tabs.Content>
          <Tabs.Content value="budget">
            <BudgetList />
          </Tabs.Content>
          <Tabs.Content value="stat">
            <Charts />
          </Tabs.Content>
          <Tabs.Content value="report">
            Generate income vs. expenses reports. Show balance over time with
            charts. Generate detailed reports based on categories and dates.
            Include CSV export options.
          </Tabs.Content>
          <Tabs.Content value="settings">Settings panel</Tabs.Content>
        </Tabs.Root>
      </Stack>
    </CategoriesProvider>
  );
};

export default Main;
