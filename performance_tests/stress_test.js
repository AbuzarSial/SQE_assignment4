import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
  vus: 50,        // 50 virtual users
  duration: '1m', // 1 minute
};

export default function () {
  let res = http.get('https://reqres.in/api/users/2');
  
  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 500ms': (r) => r.timings.duration < 500,
  });
  
  sleep(1); // 1 second wait between requests
}
