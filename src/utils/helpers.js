export const generateId = () => {
  return crypto.randomUUID();
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString();
};

export const isOverdue = (date) => {
  return new Date(date) < new Date();
};