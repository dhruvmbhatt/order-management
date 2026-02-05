const request = require('supertest');
const app = require('../src/app');

describe('Order API', () => {
  let server;
  beforeAll(() => {
    server = app.listen(0);
  });
  afterAll((done) => {
    server.close(done);
  });

  test('GET /menu returns items', async () => {
    const res = await request(server).get('/menu');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body[0]).toHaveProperty('name');
  });

  test('POST /orders validation', async () => {
    const res = await request(server).post('/orders').send({});
    expect(res.status).toBe(400);
  });

  test('Create and get order', async () => {
    const orderData = {
      items: [{ id: 'pizza-1', name: 'Margherita Pizza', price: 9.99, quantity: 2 }],
      customer: { name: 'John', address: '123 Road', phone: '555-0100' }
    };
    const createRes = await request(server).post('/orders').send(orderData);
    expect(createRes.status).toBe(201);
    const id = createRes.body.id;

    const getRes = await request(server).get(`/orders/${id}`);
    expect(getRes.status).toBe(200);
    expect(getRes.body.id).toBe(id);
    expect(getRes.body.status).toBeDefined();
  });

  test('Patch status', async () => {
    const orderData = {
      items: [{ id: 'salad-1', name: 'Green Salad', price: 6.5, quantity: 1 }],
      customer: { name: 'Alice', address: '456 Lane', phone: '555-0200' }
    };
    const createRes = await request(server).post('/orders').send(orderData);
    const id = createRes.body.id;
    const patchRes = await request(server).patch(`/orders/${id}/status`).send({ statusIndex: 2 });
    expect(patchRes.status).toBe(200);
    expect(patchRes.body.status).toBe('Out for Delivery');
  });
});
