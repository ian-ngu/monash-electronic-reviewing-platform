const axios = require('axios');

describe('API Tests', () => {
    test('should fetch reviews successfully', async () => {
        const response = await axios.get('http://localhost:3000/api/db/reviews');
        expect(response.status).toBe(200);
        expect(response.data).toBeDefined();
    });

    test('should post a new review', async () => {
        const reviewData = {
            customer_id: "66c9a9a033e0ad3a9ba42815",
            business_id: "66af575b599f14f983b70ab4",
            reviewTitle: "Testing review",
            reviewContent: "Testing post request :)",
            reviewRating: 3.5,
        };
        const response = await axios.post('http://localhost:3000/api/db/reviews', reviewData);
        expect(response.status).toBe(201);
    });
});
