import api from '../Api';

export const getPeriodicalExpense = async (period) => {
  const token = localStorage.getItem('accessToken');

  const params = {
    period: period,
  };

  try {
    const response = await api.get('/stat/periodical-expense/', {
      params: params,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const getMonthlyExpenseOfCategory = async (month) => {
  const token = localStorage.getItem('accessToken');

  const params = {
    month: month,
  };

  try {
    const response = await api.get('/stat/monthly-expense-of-category/', {
      params: params,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const getIncomeVsExpense = async () => {
  const token = localStorage.getItem('accessToken');

  try {
    const response = await api.get('/dashboard/income-vs-expense/', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const getMonthlyBudgetVsExpense = async (params) => {
  const token = localStorage.getItem('accessToken');

  try {
    const response = await api.get('/stat/monthly-budget-vs-expense/', {
      params: params,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const getSummaryCard = async (month) => {
  const token = localStorage.getItem('accessToken');

  const params = {
    month: month,
  };

  try {
    const response = await api.get('/dashboard/summary-card/', {
      params: params,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error) {
    console.log(error);
  }
};
