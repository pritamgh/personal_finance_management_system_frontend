import api from '../Api';

export const getCategories = async () => {
  const token = localStorage.getItem('accessToken');

  try {
    const response = await api.get('/transaction/categories/', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (response.status === 200 && response.data[0].status === 'success') {
      return response.data;
    } else {
      console.log('Error fetching categories.');
    }
  } catch (error) {
    console.log(error);
  }
};

export const getExpenseSubCategories = async () => {
  const token = localStorage.getItem('accessToken');

  try {
    const response = await api.get('/transaction/expense/sub-categories/', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const getTransactions = async (params) => {
  const token = localStorage.getItem('accessToken');

  try {
    const response = await api.get('/transaction/list/', {
      params: params,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error) {
    console.error(error);
  }
};

export const createTransaction = async (payload) => {
  const token = localStorage.getItem('accessToken');

  try {
    const response = await api.post('/transaction/create/', payload, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const updateTransaction = async (id, payload) => {
  const token = localStorage.getItem('accessToken');

  try {
    const response = await api.patch(`/transaction/update/${id}`, payload, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const deleteTransaction = async (id) => {
  const token = localStorage.getItem('accessToken');

  try {
    const response = await api.delete(`/transaction/delete/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const getRecentTransactions = async (params) => {
  const token = localStorage.getItem('accessToken');

  try {
    const response = await api.get('/transaction/recent-list/', {
      params: params,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error) {
    console.error(error);
  }
};
