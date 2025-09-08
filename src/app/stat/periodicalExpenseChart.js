'use client';

import { useState, useEffect } from 'react';
import { Stack, Text } from '@chakra-ui/react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
} from 'recharts';
import { Select } from 'chakra-react-select';
import { getPeriodicalExpense } from './routes';
import { periods, getOrdinalDate, colors } from '../utils';
import './style.css';

const PeriodicalExpense = () => {
  const [data, setData] = useState([]);
  const [selectedPeriod, setSelectedPeriod] = useState({
    value: 'Weekly',
    label: 'Weekly',
  });

  useEffect(() => {
    const fetchPeriodicalExpense = async () => {
      try {
        const period = 'Weekly';
        const result = await getPeriodicalExpense(selectedPeriod.value);
        if (result.status === 200 && result.data[0].status === 'success') {
          const expenses = result.data[0].data;
          if (selectedPeriod.value === 'Weekly') {
            const formatted_expenses = [];
            expenses.forEach((expense) => {
              const ordinalTransactionDate = getOrdinalDate(
                expense.transaction_date
              );
              formatted_expenses.push({
                transaction_date: ordinalTransactionDate,
                total: expense.total,
              });
            });
            setData(formatted_expenses);
          } else {
            setData(expenses);
          }
        } else if (
          result.data[1] === 204 &&
          result.data[0].status === 'error'
        ) {
          console.log(result.data[0].message);
        } else {
          console.log('Error fetching periodic expenses.');
        }
      } catch (error) {
        console.log('Error fetching periodic expenses:', error);
      }
    };

    fetchPeriodicalExpense();
  }, []);

  const handlePeriodChange = async (event) => {
    try {
      setData([]);
      setSelectedPeriod({ value: event.value, label: event.label });
      const period = event.value;
      const result = await getPeriodicalExpense(period);
      if (result.status === 200 && result.data[0].status === 'success') {
        const expenses = result.data[0].data;
        if (period === 'Weekly') {
          const formatted_expenses = [];
          expenses.forEach((expense) => {
            const ordinalTransactionDate = getOrdinalDate(
              expense.transaction_date
            );
            formatted_expenses.push({
              transaction_date: ordinalTransactionDate,
              total: expense.total,
            });
          });
          setData(formatted_expenses);
        } else {
          setData(expenses);
        }
      } else if (result.data[1] === 204 && result.data[0].status === 'error') {
        console.log(result.data[0].message);
      } else {
        console.log('Error fetching periodic expenses.');
      }
    } catch (error) {
      console.log('Error fetching periodic expenses:', error);
    }
  };

  const getPath = (x, y, width, height) => {
    return `M${x},${y + height}C${x + width / 3},${y + height} ${
      x + width / 2
    },${y + height / 3}
    ${x + width / 2}, ${y}
    C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${y + height} ${
      x + width
    }, ${y + height}
    Z`;
  };

  const TriangleBar = (props) => {
    const { fill, x, y, width, height } = props;
    return <path d={getPath(x, y, width, height)} stroke="none" fill={fill} />;
  };

  return (
    <Stack borderWidth="1px" p={2} borderRadius="md" boxSize="md">
      <Text>Periodical Expenses</Text>
      <Select
        className="barChartPeriodSelect"
        options={periods}
        value={selectedPeriod}
        onChange={handlePeriodChange}
        width={25}
      />
      <ResponsiveContainer maxHeight={400} width={400}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="transaction_date" />
          <YAxis />
          <Bar
            dataKey="total"
            fill="#8884d8"
            shape={<TriangleBar />}
            label={{ position: 'top' }}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % 20]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Stack>
  );
};

export default PeriodicalExpense;
