const fetchRequest = async (url: any, options: any = {}) => {
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  return fetch(url, {
    ...options,
    headers,
  })
    .then(response => {
      if (response.status === 401) {
        // window.location.href = '/login';
        // return;
      }

      // if (!response.ok) {
      //   throw new Error(`HTTP error: ${response.status}`);
      // }

      return response.json();
    })
    .catch(error => {
      console.error("error: ", error);
    });
};

export default fetchRequest;