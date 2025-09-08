import api from '../Api';

export const getBudgets = async () => {
  const token = localStorage.getItem('accessToken');

  try {
    const response = await api.get('/budget/list/', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error) {
    console.error('Error fetching budgets:', error);
  }
};

export const createBudget = async (payload) => {
  const token = localStorage.getItem('accessToken');

  try {
    const response = await api.post('/budget/create/', payload, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const deleteBudget = async (id) => {
  const token = localStorage.getItem('accessToken');

  try {
    const response = await api.delete(`/budget/delete/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const getBudgetStatus = async (id) => {
  const token = localStorage.getItem('accessToken');

  try {
    const response = await api.get(`/budget/status/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const getBudgetUsage = async (month) => {
  const token = localStorage.getItem('accessToken');

  const params = {
    month: month,
  };

  try {
    const response = await api.get(`/budget/usage/`, {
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
