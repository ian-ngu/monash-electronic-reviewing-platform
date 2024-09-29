require('dotenv').config();
const request = require('supertest');
const { getSession } = require('next-auth/react');


jest.mock('next-auth/react', () => ({
    getSession: jest.fn(),
}));

describe('API Tests', () => {
    let token;
    let postedReviewId;

    const url = process.env.NEXTAUTH_URL;

    beforeAll(async () => {
        token = 'eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIn0..Y-dP_B6nMHLsR2Rb.pihDeOhrvHxkgZ6YwAOyzrN7L04wUnGFAJGiMfPI6yey7p4YxMX1KXXUUBEjgY5oiRWBpjhgpKqvf9b-vLIKkcyRsIJlkQlfk4SNNMQsbyOWzHoHkMCN3ZrQ7nABmxfZgBEemjGIfbwI9cCwORA0MQiJ_AHi3L6zieai5TWw9itIbFbrEBZKqUjKWAJpHxqPRl491FFOSPN79pUUnZOBK8R5mQuUnVkz1jO1HYrl2nAQ4u0MVM3sD-0zxMInpvss6673FMLw1Bb1GEqrFXeMe6HEp4miPgaHaQnuU6g_bBWAdiBQ7WWjPh0AIeeHCqFzHR0fyNFC6KdedPo4Fb12wujdOuvD9Epc2GIrmLbFo5ukoFHv1TIKtBXR4DIzXiDw1N1pE-1QUgokZApkMcFwkO6Uh-Ab__slVY5t19s.7idFbvuP5FoK4u-eYa0rUg';

        getSession.mockImplementation(() => Promise.resolve({ user: { id: 'mockedUserId' } }));
    });

    afterAll(async () => {
        jest.resetAllMocks(); // Reset mocks after tests are complete

        if (postedReviewId) {
            const response = await request(url)
                .delete(`/api/db/reviews?id=${postedReviewId}`)
                .set('Cookie', `next-auth.session-token=${token}`);

            expect(response.status).toBe(200);
            console.log(`Review with ID ${postedReviewId} has been deleted.`);
        }
    });



    test('POST /api/db/reviews should create a new review', async () => {
        const newReview = {
            customer_id: '66c9a9a033e0ad3a9ba42815',
            business_id: '66af575b599f14f983b70ab4',
            reviewTitle: 'Test Review using Jest',
            reviewContent: 'This is a test review using Jest.',
            reviewRating: 4,
        };
        // Simulate the request to the API route directly
        const response = await request(url) // Replace with your app's base URL
            .post('/api/db/reviews')
            .set('Cookie', `next-auth.session-token=${token}`) // Set the session token in the cookie
            .send(newReview);

        expect(response.status).toBe(201); // status meaning the review has been successfully posted

        postedReviewId = response.body._id;

        console.log("Review with id: " + postedReviewId + " has been added")

    });

    test('GET /api/db/reviews get the review we just posted', async () => {
        const businessId = '66af575b599f14f983b70ab4';

        const response = await request(url)
            .get(`/api/db/reviews?business_id=${businessId}`)
            .set('Cookie', `next-auth.session-token=${token}`)

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('status', 200);// status meaning the review has been successfully posted

        // testing that the review posted from the previous test exists in the database
        const postedReview = response.body.data.find(review => review._id === postedReviewId);
        expect(postedReview).toBeDefined();

    });

    test('Testing input validation: Missing a Review Title', async () => {
        const newReview = {
            customer_id: '66c9a9a033e0ad3a9ba42815',
            business_id: '66af575b599f14f983b70ab4',
            // reviewTitle: 'Test Review using Jest',
            reviewContent: 'This is a test review using Jest.',
            reviewRating: 4,
        };
        // Simulate the request to the API route directly
        const response = await request(url)
            .post('/api/db/reviews')
            .set('Cookie', `next-auth.session-token=${token}`) // Set the session token in the cookie
            .send(newReview);

        expect(response.status).toBe(500); // status meaning the review has NOT been successfully posted

    });

    test('Testing input validation: Missing content of the review', async () => {
        const newReview = {
            customer_id: '66c9a9a033e0ad3a9ba42815',
            business_id: '66af575b599f14f983b70ab4',
            reviewTitle: 'Test Review using Jest',
            // reviewContent: 'This is a test review using Jest.',
            reviewRating: 4,
        };
        // Simulate the request to the API route directly
        const response = await request(url)
            .post('/api/db/reviews')
            .set('Cookie', `next-auth.session-token=${token}`)
            .send(newReview);

        expect(response.status).toBe(500); // status meaning the review has NOT been successfully posted

    });

    test('Testing input validation: Missing a Rating', async () => {
        const newReview = {
            customer_id: '66c9a9a033e0ad3a9ba42815',
            business_id: '66af575b599f14f983b70ab4',
            reviewTitle: 'Test Review using Jest',
            reviewContent: 'This is a test review using Jest.',
            // reviewRating: 4,
        };

        const response = await request(url)
            .post('/api/db/reviews')
            .set('Cookie', `next-auth.session-token=${token}`)
            .send(newReview);

        expect(response.status).toBe(500); // status meaning the review has NOT been successfully posted

    });


});

