'use client';

import { useState, useEffect } from 'react';
import { Box, Heading, Progress, Text, VStack, HStack } from '@chakra-ui/react';
import { getBudgetUsage } from '../budget/routes';
import { categoryIcons, monthsIndexed } from '../utils';

export default function BudgetUsage() {
  const [data, setData] = useState([]);
  const currentMonth = monthsIndexed[new Date().getMonth()];

  useEffect(() => {
    const fetchBudgetUsage = async () => {
      try {
        const result = await getBudgetUsage(currentMonth);
        if (result.status === 200 && result.data[0].status === 'success') {
          setData(result.data[0].data);
        } else if (
          result.data[1] === 204 &&
          result.data[0].status === 'error'
        ) {
          console.log(result.data[0].message);
        } else {
          console.log('Error fetching budget usage.');
        }
      } catch (error) {
        console.log('Error fetching budget usage.', error);
      }
    };

    fetchBudgetUsage();
  }, []);

  return (
    <Box borderWidth="1px" p={4} borderRadius="md">
      <Heading size="md" mb={4}>
        Budget Usage by Category
      </Heading>
      <VStack spacing={4} align="stretch">
        {data.map((item, index) => {
          const isOver = item.percentage > 100;

          return (
            <Box key={index}>
              <HStack justify="space-between">
                <Text>
                  {categoryIcons.get(item.transaction_type_category) || null}
                  {item.transaction_type_category}
                </Text>
                <Text fontSize="sm" color={isOver ? 'red.500' : 'gray.600'}>
                  {item.percentage > 100
                    ? 'Over Budget'
                    : `${item.percentage}%`}
                </Text>
              </HStack>
              <Progress.Root
                value={Math.min(item.percentage, 100)}
                size="sm"
                colorScheme={
                  item.percentage > 90
                    ? 'red'
                    : item.percentage > 70
                      ? 'yellow'
                      : 'green'
                }
                mt={1}
              />
            </Box>
          );
        })}
      </VStack>
    </Box>
  );
}
