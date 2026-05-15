import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
  vus: 1000,
  duration: '5m',
};

export default function () {

  // FRONTEND
  http.get('https://employe-ken-ful.duckdns.org/');

  // EMPLOYE SERVICE
  http.get('https://employe-ken-ful.duckdns.org/api/employes');

  // SALAIRE SERVICE
  http.get('https://employe-ken-ful.duckdns.org/api/salaires');

  // STAT SERVICE
  http.get('https://employe-ken-ful.duckdns.org/api/stats');

  sleep(1);
}

