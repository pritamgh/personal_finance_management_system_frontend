'use client';

import { useState } from 'react';
import { Grid, GridItem, Flex, Tabs, Stack, Text } from '@chakra-ui/react';
import { FaChartBar, FaChartLine } from 'react-icons/fa';
import PeriodicalExpense from './periodicalExpenseChart';
import MonthlyExpenseOfCategory from './expenseOfCategoryChart';
import MonthlyBudgetVsExpense from './budgetVsExpenseChart';

const Charts = () => {
  const [value, setValue] = useState('trend');

  return (
    <Flex direction="column" gap="2" justify="center">
      <Stack padding="20px">
        <Tabs.Root
          value={value}
          onValueChange={(e) => setValue(e.value)}
          lazyMount
          variant="subtle"
          width={{ base: '100%', sm: 'auto' }}
        >
          <Tabs.List>
            <Tabs.Trigger value="trend">
              <FaChartBar />
              Trend
            </Tabs.Trigger>
            <Tabs.Trigger value="predictive">
              <FaChartLine />
              Predictive
            </Tabs.Trigger>
          </Tabs.List>

          <Tabs.Content value="trend">
            <Text textStyle="lg" paddingBottom={6}>
              Historical datas for Income, Expenses and Budget over time.
            </Text>
            <Flex>
              <Grid templateColumns="repeat(2, 1fr)" gap={6}>
                <GridItem>
                  <PeriodicalExpense />
                </GridItem>
                <GridItem>
                  <MonthlyExpenseOfCategory />
                </GridItem>
                {/* <GridItem>
                  <MonthlyIncomeVsExpense />
                </GridItem> */}
                <GridItem>
                  <MonthlyBudgetVsExpense />
                </GridItem>
              </Grid>
            </Flex>
          </Tabs.Content>
          <Tabs.Content value="predictive">
            Future expense predictions.
          </Tabs.Content>
        </Tabs.Root>
      </Stack>
    </Flex>
  );
};

export default Charts;
