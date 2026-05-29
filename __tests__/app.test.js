const request = require('supertest');
const express = require('express');

const app = express();
app.get('/', (req, res) => {
  res.send('Hello from Node.js CI/CD demo!');
});

describe('GET /', () => {
  it('should return hello message', async () => {
    const res = await request(app).get('/');
    expect(res.text).toBe('Hello from Node.js CI/CD demo!');
    expect(res.statusCode).toBe(200);
  });
});
