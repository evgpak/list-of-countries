import './scss/main.scss'
import 'bootstrap';
import { getCountries } from './countries.js';
import { renderItem, sortByName, setPageHeading } from './utils.js';

setPageHeading(import.meta.env.VITE_APP_TITLE);

const countries = await getCountries('name', 'currencies', 'flag', 'capital', 'region', 'maps');

const countriesSorted = sortByName(countries);

for (let country of countriesSorted) {
  renderItem(country);
}
