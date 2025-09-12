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

export function renderItem(country) {
  const countryTemplate = document.querySelector('#country-item-template');
  const countryItem = countryTemplate.content.cloneNode(true);

  countryItem.querySelector('.js-country-name').textContent = `${country.name.common} ${country.flag}`;
  countryItem.querySelector('.js-country-region').textContent = country.region;
  countryItem.querySelector('.js-country-capital').textContent = country.capital[0];

  const currency = Object.values(country.currencies)[0];
  countryItem.querySelector('.js-country-currency').textContent = `${currency?.name || ''} ${currency?.symbol || ''}`;

  countryItem.querySelector('.js-country-map').href = country.maps.googleMaps;

  const countriesContainer = document.querySelector('.js-countries-container');
  countriesContainer.appendChild(countryItem);
}

export function sort(countries) {
  return countries.toSorted((a, b) => {
    return a.name.common.localeCompare(b.name.common);
  });
}
