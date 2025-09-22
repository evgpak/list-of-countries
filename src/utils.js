function renderItem(country) {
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

function sortByName(countries) {
  return countries.toSorted((a, b) => {
    return a.name.common.localeCompare(b.name.common);
  });
}

function setPageHeading(title) {
  const pageHeadingEl = document.querySelector('.js-page-heading');
  if (pageHeadingEl) {
    pageHeadingEl.textContent = title;
  }
}

export { renderItem, sortByName, setPageHeading }
