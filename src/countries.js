const apiUrl = import.meta.env.VITE_APP_REST_COUNTRIES_URL;

async function getCountries(...fields) {
  const params = new URLSearchParams({
    'fields': fields
  });
  const query = params.toString();

  const url = `${apiUrl}/all?${query}`;

  const response = await fetch(url, {
    headers: {
      'Accept': 'application/json'
    }
  });

  return await response.json();
}

export { getCountries }
