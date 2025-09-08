'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { getCategories, getSubCategories } from './route';

const CategoriesContext = createContext();

export const useContextProvider = () => {
  return useContext(CategoriesContext);
};

export const CategoriesProvider = ({ children }) => {
  const [incomeCategories, setIncomeCategories] = useState([]);
  const [expenseCategories, setExpenseCategories] = useState([]);
  const [incomeSubCategories, setIncomeSubCategories] = useState({});
  const [expenseSubCategories, setExpenseSubCategories] = useState({});
  const categories = {
    incomeCategories: incomeCategories,
    expenseCategories: expenseCategories,
  };
  const subCategories = {
    incomeSubCategories: incomeSubCategories,
    expenseSubCategories: expenseSubCategories,
  };

  // Fetch Categories
  useEffect(() => {
    const fetchCategories = async () => {
      const result = await getCategories();
      if (result.status === 200 && result.data[0].status === 'success') {
        setIncomeCategories(result.data[0].data['income']);
        setExpenseCategories(result.data[0].data['expense']);
      } else {
        console.log('Error fetching categories.');
      }
    };

    // Fetch Subcategories
    const fetchSubCategories = async () => {
      const result = await getSubCategories();
      if (result.status === 200 && result.data[0].status === 'success') {
        setIncomeSubCategories(result.data[0].data['income']);
        setExpenseSubCategories(result.data[0].data['expense']);
      } else {
        console.log('Error fetching sub categories.');
      }
    };

    fetchCategories();
    fetchSubCategories();
  }, []);

  return (
    <CategoriesContext.Provider value={{ categories, subCategories }}>
      {children}
    </CategoriesContext.Provider>
  );
};
