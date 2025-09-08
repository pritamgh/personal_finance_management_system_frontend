import api from '../Api';

export const getCategories = async () => {
  const token = localStorage.getItem('accessToken');

  try {
    const response = await api.get('/transaction/categories/', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const getSubCategories = async () => {
  const token = localStorage.getItem('accessToken');

  try {
    const response = await api.get('/transaction/sub-categories/', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error) {
    console.log(error);
  }
};
