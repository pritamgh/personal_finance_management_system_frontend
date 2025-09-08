'use client';

import { useState, useEffect } from 'react';
import {
  Box,
  Badge,
  Stack,
  VStack,
  HStack,
  Text,
  Separator,
  Icon,
} from '@chakra-ui/react';
import { FiArrowDownCircle, FiArrowUpCircle } from 'react-icons/fi';
import { getRecentTransactions } from '../transaction/routes';

const RecentTransactions = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchRecentTransactions = async () => {
      try {
        const result = await getRecentTransactions();
        if (result.status === 200 && result.data[0].status === 'success') {
          setData(result.data[0].data);
        } else if (
          result.data[1] === 204 &&
          result.data[0].status === 'error'
        ) {
          console.log(result.data[0].message);
        } else {
          console.log('Error fetching recent transactions.');
        }
      } catch (error) {
        console.log('Error fetching recent transactions.', error);
      }
    };

    fetchRecentTransactions();
  }, []);

  return (
    <Box bg="gray.800" p={6} borderRadius="lg" boxShadow="md" color="white">
      <VStack spacing={4} align="stretch">
        {data.map((transaction, index) => (
          <Box key={transaction.id}>
            <HStack justify="space-between" align="start">
              <Box>
                <HStack spacing={2} mb={1}>
                  <Icon
                    as={
                      transaction.transaction_type === 'Income'
                        ? FiArrowUpCircle
                        : FiArrowDownCircle
                    }
                    color={
                      transaction.transaction_type === 'Income'
                        ? 'green.400'
                        : 'red.400'
                    }
                    boxSize={5}
                  />
                  <Text fontWeight="semibold">
                    {transaction.transaction_type_category}
                  </Text>
                </HStack>

                <Stack direction="row" spacing={2}>
                  <Badge
                    colorScheme={
                      transaction.transaction_type === 'Income'
                        ? 'green'
                        : 'red'
                    }
                    variant="subtle"
                    borderRadius="full"
                    px={2}
                  >
                    {transaction.transaction_type}
                  </Badge>
                  <Text fontSize="sm" color="gray.400">
                    {new Date(transaction.transaction_date).toLocaleDateString(
                      'en-IN',
                      {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      }
                    )}
                  </Text>
                </Stack>
              </Box>

              <Badge
                colorScheme={
                  transaction.transaction_type === 'Income' ? 'green' : 'red'
                }
                borderRadius="full"
                px={3}
                fontSize="sm"
              >
                ₹{Math.abs(transaction.amount).toLocaleString('en-IN')}
              </Badge>
            </HStack>
            {index < data.length - 1 && <Separator mt={3} opacity={0.2} />}
          </Box>
        ))}
      </VStack>
    </Box>
  );
};

export default RecentTransactions;
