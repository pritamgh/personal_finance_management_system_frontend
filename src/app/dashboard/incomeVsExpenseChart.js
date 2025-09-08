'use client';

import { useState, useEffect } from 'react';
import { Box } from '@chakra-ui/react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { getIncomeVsExpense } from '../stat/routes';

const IncomeVsExpense = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchIncomeVsExpense = async () => {
      try {
        const result = await getIncomeVsExpense();
        if (result.status === 200 && result.data[0].status === 'success') {
          setData(result.data[0].data);
        } else if (
          result.data[1] === 204 &&
          result.data[0].status === 'error'
        ) {
          console.log(result.data[0].message);
        } else {
          console.log('Error fetching monthly incomes vs expense.');
        }
      } catch (error) {
        console.log('Error fetching monthly incomes vs expense.', error);
      }
    };

    fetchIncomeVsExpense();
  }, []);

  return (
    <Box bg="gray.800" p={6} borderRadius="lg" boxShadow="md" color="white">
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="income" stroke="#2B6CB0" />
          <Line type="monotone" dataKey="expense" stroke="#E53E3E" />
        </LineChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default IncomeVsExpense;
