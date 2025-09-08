'use client';

import { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { Box, Heading } from '@chakra-ui/react';
import { getMonthlyExpenseOfCategory } from '../stat/routes';
import { monthsIndexed } from '../utils';

const COLORS = ['#3182CE', '#2C7A7B', '#D69E2E'];

export default function ExpensePieChart() {
  const [data, setData] = useState([]);
  const currentMonth = monthsIndexed[new Date().getMonth()];

  useEffect(() => {
    const fetchMonthlyExpenseOfCategory = async () => {
      try {
        const result = await getMonthlyExpenseOfCategory(currentMonth);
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
        <text x="100" y="100" fill="white" fontSize="16">
          {data?.transaction_type_category} ({data?.total})
        </text>
      </svg>
    );
  };

  return (
    <Box borderWidth="1px" p={4} borderRadius="md">
      <Heading size="md" mb={4}>
        {currentMonth}'s Expense Breakdown
      </Heading>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={data}
            dataKey="total"
            outerRadius={100}
            labelLine={false}
            label={totalAmountLabel}
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={categoryNameTooltip} />
        </PieChart>
      </ResponsiveContainer>
    </Box>
  );
}
