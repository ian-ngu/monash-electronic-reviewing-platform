import { model, models, Schema } from "mongoose";

const reviewSchema = new Schema({
    // reviewId: {
    //     description: "A unique identifier for a review",
    //     type: "number",
    //     required: true
    // },
    userId: {
        description: "A unique identifier for the user who wrote the review",
        type: "string",
        required: true
    },
    // businessId: {
    //     description: "A unique identifier for the business this review is for",
    //     type: "number"
    // },
    // reviewAnonymous: {
    //     description: "Indicates whether the review is anonymous",
    //     type: "boolean"
    // },
    reviewTitle: {
        description: "The title of the review",
        type: "string",
        required: true
    },
    reviewContent: {
        description: "The content of the review",
        type: "string",
        required: true
    },
    reviewRating: {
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