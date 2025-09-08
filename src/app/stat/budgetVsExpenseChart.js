'use client';

import { useState, useEffect } from 'react';
import { HStack, Stack, Text } from '@chakra-ui/react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { Select } from 'chakra-react-select';
import { getMonthlyBudgetVsExpense } from './routes';
import { useContextProvider } from '../context/contextProvider';
import { months, colors } from '../utils';
import './style.css';

const MonthlyBudgetVsExpense = () => {
  const [data, setData] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const { categories, subCategories } = useContextProvider();
  const expenseCategories = categories.expenseCategories;
  const expenseSubCategories = subCategories.expenseSubCategories;

  useEffect(() => {
    const fetchMonthlyBudgetVsExpense = async () => {
      try {
        const params = {
          month: 'January',
        };
        const result = await getMonthlyBudgetVsExpense(params);
        if (result.status === 200 && result.data[0].status === 'success') {
          setData(result.data[0].data);
        } else if (
          result.data[1] === 204 &&
          result.data[0].status === 'error'
        ) {
          console.log(result.data[0].message);
        } else {
          console.log('Error fetching monthly incomes vs expenses.');
        }
      } catch (error) {
        console.log('Error fetching monthly incomes vs expenses.', error);
      }
    };

    fetchMonthlyBudgetVsExpense();
  }, []);

  const handleMonthChange = async (event) => {
    try {
      setSelectedMonth(event.value);
      const params = {
        month: selectedMonth,
      };
      const result = await getMonthlyBudgetVsExpense(params);
      if (result.status === 200 && result.data[0].status === 'success') {
        setData(result.data[0].data);
      } else if (result.data[1] === 204 && result.data[0].status === 'error') {
        console.log(result.data[0].message);
      } else {
        console.log('Error fetching monthly budget vs expenses.');
      }
    } catch (error) {
      console.log('Error fetching monthly budget vs expenses:', error);
    }
  };

  const handleCategoryChange = async (event) => {
    console.log(event.value);
    setSelectedCategory(event.selected);
    // transaction_type_category_id: selectedCategory,
    // transaction_type_subcategory_id: selectedSubCategory,
    const params = {
      month: selectedMonth,
      transaction_type_category_id: selectedCategory,
    };
    try {
      const result = await getMonthlyBudgetVsExpense(params);
      if (result.status === 200 && result.data[0].status === 'success') {
        setData(result.data[0].data);
      } else if (result.data[1] === 204 && result.data[0].status === 'error') {
        console.log(result.data[0].message);
      } else {
        console.log('Error fetching monthly budget vs expenses.');
      }
    } catch (error) {
      console.log('Error fetching monthly budget vs expenses:', error);
    }
  };

  // const handleSetSelectedCategory = (event) => {
  //   const categoryId = event.value;
  //   setSelectedCategory(categoryId);
  //   if (expenseSubCategories[categoryId]) {
  //     setShowSubCategories(expenseSubCategories[categoryId]);
  //   }
  // };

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
      <Text>Monthly Budget vs. Expenses</Text>
      <HStack>
        <Select
          className="pieChartMonthBudVsExpSelect"
          options={months}
          onChange={handleMonthChange}
        />
        {selectedMonth != '' && (
          <Select
            options={expenseCategories}
            selected={selectedCategory}
            onChange={handleCategoryChange}
            placeholder="Category"
          />
        )}
      </HStack>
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

export default MonthlyBudgetVsExpense;
