export default () => {
  const token = document.cookie.split("=")[1];
  if (token) {
    return token;
  }
  return " ";
};
