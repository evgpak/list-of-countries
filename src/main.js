import './scss/main.scss'
import 'bootstrap';
import { getCountries } from './countries.js';

const countries = await getCountries('name', 'currencies', 'flag', 'capital', 'region', 'maps');
