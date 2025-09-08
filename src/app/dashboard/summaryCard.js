'use client';

import { useState, useEffect } from 'react';
import {
  SimpleGrid,
  Box,
  Badge,
  HStack,
  Stat,
  FormatNumber,
  Text,
} from '@chakra-ui/react';
import { getSummaryCard } from '../stat/routes';
import { monthsIndexed } from '../utils';

const SummaryCard = () => {
  const growth = 12; // or pass as prop
  const isPositive = growth >= 0;
  const [data, setData] = useState([]);
  const currentMonth = monthsIndexed[new Date().getMonth()];

  useEffect(() => {
    const fetchSummaryCard = async () => {
      try {
        const result = await getSummaryCard(currentMonth);
        if (result.status === 200 && result.data[0].status === 'success') {
          setData(result.data[0].data);
        } else if (
          result.data[1] === 204 &&
          result.data[0].status === 'error'
        ) {
          console.log(result.data[0].message);
        } else {
          console.log('Error fetching summaries.');
        }
      } catch (error) {
        console.log('Error fetching summaries.', error);
      }
    };

    fetchSummaryCard();
  }, []);

  return (
    <SimpleGrid columns={{ base: 1, sm: 2, md: 2, lg: 4 }} spacing={4} mb={8}>
      {data.map((card, idx) => (
        <Box
          key={idx}
          p={5}
          bg="gray.800"
          borderRadius="lg"
          boxShadow="md"
          transition="all 0.2s ease"
          _hover={{
            bg: 'gray.700',
            transform: 'translateY(-4px)',
            boxShadow: 'lg',
            cursor: 'pointer',
          }}
          maxW="xs"
          color="white"
        >
          <Stat.Root>
            <Stat.Label fontSize="sm" color="gray.400">
              <Text fontSize="2xl">{card.icon}</Text> {card.label}
            </Stat.Label>
            <HStack>
              <Stat.ValueText fontSize="xl" fontWeight="bold">
                {card.label != 'Budget Used' ? (
                  <FormatNumber
                    value={card.amount}
                    style="currency"
                    currency="INR"
                  />
                ) : (
                  <Text>{card.amount}%</Text>
                )}
              </Stat.ValueText>
            </HStack>

            {/* ✅ Highlight category */}
            <Text fontSize="xs" color="gray.300" mt={2}>
              {card.label === 'Total Income'
                ? 'Top income source: '
                : card.label === 'Total Expense'
                  ? 'Top expense category: '
                  : card.label === 'Budget Used'
                    ? 'Most used budget: '
                    : 'Main source: '}
              <Text as="span" fontWeight="semibold">
                {card.transaction_type_category}
              </Text>
            </Text>
          </Stat.Root>
        </Box>
      ))}
    </SimpleGrid>
  );
};

export default SummaryCard;
