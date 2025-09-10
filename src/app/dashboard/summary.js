'use client';

import {
  Box,
  Grid,
  GridItem,
  Heading,
  Text,
  VStack,
  Spacer,
  Badge,
  Flex,
  Icon,
} from '@chakra-ui/react';
import { FiClock, FiActivity } from 'react-icons/fi';
import SummaryCard from './summaryCard';
import RecentTransactions from './recentTransactions';
import ExpensePieChart from './expensePieChart';
import IncomeVsExpense from './incomeVsExpenseChart';
import BudgetUsage from './budgetUsage';

const CardContainer = ({ children, ...props }) => (
  <Box
    bg="gray.800"
    borderRadius="lg"
    p={6}
    w="100%"
    boxShadow="md"
    color="white"
    transition="all 0.2s ease"
    mb={6}
    {...props}
  >
    {children}
  </Box>
);

export default function Dashboard() {
  return (
    <Box bg="gray.900" minH="100vh" px={6} py={6} color="white">
      {/* Header */}
      <Flex align="center" mb={6}>
        <Heading fontSize="2xl">Dashboard</Heading>
        <Spacer />
      </Flex>

      {/* Summary Cards */}
      <SummaryCard />

      {/* Charts and Transactions */}
      <Grid templateColumns={{ base: '1fr', md: '1.6fr 1.2fr' }} gap={6}>
        {/* Left Panel */}
        <GridItem>
          <CardContainer>
            <Flex justify="space-between" align="center" mb={4}>
              <Flex align="center" gap={2}>
                <Icon as={FiActivity} color="gray.400" boxSize={4} />
                <Text fontWeight="bold" fontSize="md">
                  Spending Trend (Monthly Income vs. Expense)
                </Text>
              </Flex>
            </Flex>
            <IncomeVsExpense />
          </CardContainer>

          <CardContainer>
            <ExpensePieChart />
          </CardContainer>
        </GridItem>

        {/* Right Panel */}
        <GridItem>
          <VStack spacing={6}>
            <CardContainer>
              <Flex justify="space-between" align="center" mb={4}>
                <Flex align="center" gap={2}>
                  <Icon as={FiClock} color="gray.400" boxSize={4} />
                  <Text fontWeight="bold" fontSize="md">
                    Recent Transactions
                  </Text>
                </Flex>
                <Badge
                  colorScheme="red"
                  borderRadius="full"
                  px={3}
                  fontSize="sm"
                >
                  10
                </Badge>
              </Flex>

              <Box
                maxH="360px"
                overflowY="auto"
                pr={2}
                sx={{
                  '&::-webkit-scrollbar': {
                    width: '6px',
                  },
                  '&::-webkit-scrollbar-thumb': {
                    background: '#4A5568',
                    borderRadius: '6px',
                  },
                  scrollBehavior: 'smooth',
                }}
              >
                <RecentTransactions />
              </Box>
            </CardContainer>

            <CardContainer mb={0}>
              <BudgetUsage />
            </CardContainer>
          </VStack>
        </GridItem>
      </Grid>
    </Box>
  );
}
