export async function getCountries(...fields) {
  const baseURL = import.meta.env.VITE_APP_REST_COUNTRIES_URL;
  const countriesURL = import.meta.env.VITE_APP_REST_COUNTRIES_ALL;

  const params = new URLSearchParams({
    'fields': fields
  });
  const query = params.toString();

  const url = `${baseURL}${countriesURL}?${query}`;

  const response = await fetch(url, {
    headers: {
      'Accept': 'application/json'
    }
  });

  return await response.json();
}
