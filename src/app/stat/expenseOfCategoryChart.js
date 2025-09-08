'use client';

import { useState, useEffect } from 'react';
import { Stack, Text } from '@chakra-ui/react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { Select } from 'chakra-react-select';
import { getMonthlyExpenseOfCategory } from './routes';
import { months, monthsIndexed, colors } from '../utils';
import './style.css';

const MonthlyExpenseOfCategory = () => {
  const [data, setData] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState({
    value: monthsIndexed[new Date().getMonth()],
    label: monthsIndexed[new Date().getMonth()],
  });

  useEffect(() => {
    const fetchMonthlyExpenseOfCategory = async () => {
      try {
        const result = await getMonthlyExpenseOfCategory(selectedMonth.value);
        if (result.status === 200 && result.data[0].status === 'success') {
          setData(result.data[0].data);
        } else if (
          result.data[1] === 204 &&
          result.data[0].status === 'error'
        ) {
          console.log(result.data[0].message);
        } else {
          console.log('Error fetching monthly expenses.');
        }
      } catch (error) {
        console.log('Error fetching monthly expenses:', error);
      }
    };

    fetchMonthlyExpenseOfCategory();
  }, []);

  const handleMonthChange = async (event) => {
    try {
      setData([]);
      setSelectedMonth({ value: event.value, label: event.label });
      const result = await getMonthlyExpenseOfCategory(event.value);
      if (result.status === 200 && result.data[0].status === 'success') {
        setData(result.data[0].data);
      } else if (result.data[1] === 204 && result.data[0].status === 'error') {
        console.log(result.data[0].message);
      } else {
        console.log('Error fetching monthly expenses.');
      }
    } catch (error) {
      console.log('Error fetching monthly expenses:', error);
    }
  };

  const RADIAN = Math.PI / 180;

  const totalAmountLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <svg>
        <text
          x={x}
          y={y}
          fill="white"
          textAnchor={x > cx ? 'start' : 'end'}
          dominantBaseline="central"
        >
          {`${(percent * 100).toFixed(0)}%`}
        </text>
      </svg>
    );
  };

  const categoryNameTooltip = ({ payload }) => {
    const data = payload?.[0]?.payload;
    return (
      <svg>
        <text x="100" y="100" fill="black" fontSize="16">
          {data?.transaction_type_category} ({data?.total})
        </text>
      </svg>
    );
  };

  return (
    <Stack borderWidth="1px" p={5} borderRadius="md" boxSize="md">
      <Text>Monthly Expenses of Category wise</Text>
      <Select
        className="pieChartMonthExpCatSelect"
        options={months}
        value={selectedMonth}
        onChange={handleMonthChange}
      />
      <ResponsiveContainer maxHeight={400} width={400}>
        <PieChart margin={{ bottom: 10 }}>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={totalAmountLabel}
            outerRadius={150}
            fill="#8884d8"
            dataKey="total"
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={colors[index % colors.length]}
              />
            ))}
          </Pie>
          <Tooltip content={categoryNameTooltip} />
        </PieChart>
      </ResponsiveContainer>
    </Stack>
  );
};

export default MonthlyExpenseOfCategory;
