import './scss/main.scss'
import 'bootstrap';
import { getCountries, renderItem } from './countries.js';

const countries = await getCountries('name', 'currencies', 'flag', 'capital', 'region', 'maps');

for (let country of countries) {
  renderItem(country);
}
