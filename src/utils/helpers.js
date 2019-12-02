export const debounce = (fn, delay) => {
  let timer; return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), delay); };
};
export const throttle = (fn, limit) => {
  let inThrottle; return (...args) => { if (!inThrottle) { fn(...args); inThrottle = true; setTimeout(() => inThrottle = false, limit); } };
};
export const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);
export const truncate = (str, len) => str.length > len ? str.slice(0, len) + '...' : str;
export const noop = () => {};
export const pipe = (...fns) => (x) => fns.reduce((v, f) => f(v), x);
export const compose = (...fns) => pipe(...fns.reverse());
export const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
