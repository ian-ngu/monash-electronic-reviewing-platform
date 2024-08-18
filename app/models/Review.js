import { model, models, Schema, mongoose } from "mongoose";

const reviewSchema = new Schema({
    // reviewId: {
    //     description: "A unique identifier for a review",
    //     type: "number",
    //     required: true
    // },
    customer_id: {
        description: "A unique identifier for the user who wrote the review",
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    business_id: {
        description: "A unique identifier for the business this review is for",
        type: mongoose.Schema.Types.ObjectId, 
        required: true 
    },
    // reviewAnonymous: {
    //     description: "Indicates whether the review is anonymous",
    //     type: "boolean"
    // },
    review_title: {
        description: "The title of the review",
        type: "string",
        required: true
    },
    review_content: {
        description: "The content of the review",
        type: "string",
        required: true
    },
    review_rating: {
        description: "The rating of the review",
        type: "number",
        minimum: 1,
        maximum: 5,
        required: true
    },
    // reviewImage: {
    //     description: "The image posted with the review",
    //     type: "string",  // Changed to string to represent the image URL or path
    //     format: "uri"    // Added format to indicate this should be a URI string
    // }
}, {
    timestamps: true
});

export default models.Review || model("Review", reviewSchema);