import Review from '@/app/models/Review';
import mongoose from 'mongoose';

const url = process.env.MONGO_URL;

export async function POST(request) {
    try{ 
        const jsonBody = await request.json();
        const {userId, reviewTitle, reviewContent, reviewRating} = jsonBody;
        // Connect to the MongoDB database
        mongoose.connect(url);
        //create a new review
        const review = await Review.create({userId, reviewTitle, reviewContent, reviewRating});
        // Return a successful response with the created review
        return new Response(JSON.stringify(review), {
            status: 201,  
            headers: {
                'Content-Type': 'application/json'
            }
        });
    } catch (error) {
        return new Response(JSON.stringify({ error: 'Database error' }), {
            status: 500,
            headers: {
                'Content-Type': 'application/json'
            }
        });
    }
}