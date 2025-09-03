// Authentication utility functions
export const getToken = () => {
  return localStorage.getItem('token');
};

export const setToken = (token) => {
  localStorage.setItem('token', token);
};

export const removeToken = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export const getUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const setUser = (user) => {
  localStorage.setItem('user', JSON.stringify(user));
};

export const isAuthenticated = () => {
  const token = getToken();
  const user = getUser();
  return !!(token && user);
};

export const getUserRole = () => {
  const user = getUser();
  return user ? user.role : null;
};

export const isPatient = () => {
  return getUserRole() === 'PATIENT';
};

export const isProvider = () => {
  const role = getUserRole();
  return role === 'DOCTOR' || role === 'WELLNESS_PROVIDER';
};

export const isAdmin = () => {
  return getUserRole() === 'ADMIN';
};