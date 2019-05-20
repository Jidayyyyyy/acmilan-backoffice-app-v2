export const loadState = () => {
  try {
    const state = sessionStorage.getItem('state');

    if (state === null) {
      return undefined;
    }
    return JSON.parse(state);
  }
  catch (err) {
    return undefined;
  }
};

export const saveState = state => {
  try {
    state = JSON.stringify(state);
    sessionStorage.setItem('state', state);
  }
  catch (err) {
    console.error(err);
  }
};