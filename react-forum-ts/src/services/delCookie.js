import getCookie from "./getCookie";

export default () => {
  document.cookie = `token=${getCookie()};expires=${new Date(Date.now()).toUTCString()};path=/;`;
};
