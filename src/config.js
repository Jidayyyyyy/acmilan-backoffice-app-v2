const NODE_ENV = process.env.NODE_ENV;

let acmilan_IP = '';
let acmilan_address = '';
let fotofan_address = '';
let trivia_address = '';
let fan_assist_address = '';
let polling_address = '';
let fotofan_token = '';
let trivia_token = '';
let fan_assist_token = '';
let app_id = '';
let api_key = '';

if (NODE_ENV === 'development') {
  acmilan_IP = '';
  acmilan_address = 'https://acmilan-api-integ.netcosports.com/api/acmilan/';
  fotofan_address = 'https://acmilan-api-integ.netcosports.com/api/fotofan/';
  trivia_address = '';
  fan_assist_address = '';
  polling_address = '';
  fotofan_token = '123';
  trivia_token = '';
  fan_assist_token = '';
  app_id = '';
  api_key = '';
} else if (NODE_ENV === 'integration') {
  acmilan_IP = '';
  acmilan_address = 'https://acmilan-api-integ.netcosports.com/api/acmilan/';
  fotofan_address = 'https://acmilan-api-integ.netcosports.com/api/fotofan/';
  trivia_address = '';
  fan_assist_address = '';
  polling_address = '';
  fotofan_token = '76Mn8UXXy362b6uJ3jiJm5u4JV7swuQD';
  trivia_token = '';
  fan_assist_token = '';
  app_id = '';
  api_key = '';
} else if (NODE_ENV === 'production') {
  acmilan_IP = '';
  acmilan_address = 'https://acmilan-api-prod.netcosports.com/api/acmilan/';
  fotofan_address = 'https://acmilan-api-prod.netcosports.com/api/fotofan/';
  trivia_address = '';
  fan_assist_address = '';
  polling_address = '';
  fotofan_token = '8Q4z3fP75gzi84QiCPjz22FCxRkW9A8b';
  trivia_token = '';
  fan_assist_token = '';
  app_id = '';
  api_key = '';
}

export const config = {
  acmilan_address,
  fotofan_address,
  fan_assist_address,
  fotofan_token,
  fan_assist_token,
  polling_address,
  trivia_address,
  trivia_token,
  app_id,
  api_key,
  acmilan_IP
};
