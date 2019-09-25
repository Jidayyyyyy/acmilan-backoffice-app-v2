const NODE_ENV = process.env.NODE_ENV;

let acmilan_IP = '';
let acmilan_address = '';
let fotofan_address = '';
let motm_address= '';
let trivia_address = '';
let fan_assist_address = '';
let polling_address = '';
let fotofan_token = '';
let motm_token = '';
let trivia_token = '';
let fan_assist_token = '';
let app_id = '';
let api_key = '';

if (NODE_ENV === 'development') {
  acmilan_IP = 'https://acmilan-api-integ.netcosports.com/';
  acmilan_address = acmilan_IP + 'api/acmilan/';
  fotofan_address = acmilan_IP + 'api/fotofan/';
  motm_address =  acmilan_IP +'api/motm/';
  trivia_address = '';
  fan_assist_address = '';
  polling_address = '';
  fotofan_token = '123';
  motm_token = '58b2e429f19c592942a36072c44bdfab';
  trivia_token = '';
  fan_assist_token = '';
  app_id = '';
  api_key = '';
} else if (NODE_ENV === 'integration') {
  acmilan_IP = 'https://acmilan-api-integ.netcosports.com/';
  acmilan_address = acmilan_IP + 'api/acmilan/';
  fotofan_address = acmilan_IP + 'api/fotofan/';
  motm_address = acmilan_IP + 'api/motm/';
  trivia_address = '';
  fan_assist_address = '';
  polling_address = '';
  fotofan_token = '76Mn8UXXy362b6uJ3jiJm5u4JV7swuQD';
  motm_token = '58b2e429f19c592942a36072c44bdfab';
  trivia_token = '';
  fan_assist_token = '';
  app_id = '';
  api_key = '';
} else if (NODE_ENV === 'production') {
  acmilan_IP = 'https://acmilan-api-prod.netcosports.com/';
  acmilan_address = acmilan_IP + 'api/acmilan/';
  fotofan_address = acmilan_IP + 'api/fotofan/';
  motm_address = acmilan_IP + 'api/motm/';
  trivia_address = '';
  fan_assist_address = '';
  polling_address = '';
  fotofan_token = '8Q4z3fP75gzi84QiCPjz22FCxRkW9A8b';
  motm_token = '4e811ce7fb87cb310dd28267002ffab2';
  trivia_token = '';
  fan_assist_token = '';
  app_id = '';
  api_key = '';
}

export const config = {
  acmilan_address,
  fotofan_address,
  motm_address,
  fan_assist_address,
  fotofan_token,
  motm_token,
  fan_assist_token,
  polling_address,
  trivia_address,
  trivia_token,
  app_id,
  api_key,
  acmilan_IP
};
