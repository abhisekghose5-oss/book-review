const http = require('http');

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/v1/books',
  method: 'GET',
  timeout: 5000
};

console.log('Testing server at http://localhost:5000/api/v1/books...');

const req = http.request(options, (res) => {
  console.log(`Status Code: ${res.statusCode}`);
  
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('Response received:');
    console.log(data);
  });
});

req.on('error', (error) => {
  console.error('Error:', error.message);
  console.error('Code:', error.code);
});

req.on('timeout', () => {
  console.error('Request timed out');
  req.destroy();
});

req.end();
