import './scss/main.scss'
import 'bootstrap';
import { getCountries, renderItem, sort } from './countries.js';

const countries = await getCountries('name', 'currencies', 'flag', 'capital', 'region', 'maps');

const countriesSorted = sort(countries);

for (let country of countriesSorted) {
  renderItem(country);
}
