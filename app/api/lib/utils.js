export const getBusinessRating = (reviews, businessId) => {
  const businessReviews = removeDuplicateReviews(reviews).filter(review => review.business_id === businessId);

  if (businessReviews.length !== 0) {
    return businessReviews.reduce(
      (rating, review) => (rating + review.review_rating),
      0
    ) / businessReviews.length;
  } else {
    return 0;
  }
}

export const getNumberOfBusinessReviews = (reviews, businessId) => {
  return removeDuplicateReviews(reviews).filter(review => review.business_id === businessId).length;
};

// todo add defect and remove this
export const removeDuplicateReviews = (reviews) => {
  return reviews.reduce((acc, current) => {
    const isDuplicate = acc.some(review => review._id === current._id);
    if (!isDuplicate) {
      acc.push(current);
    }
    return acc;
  }, []);
}

export const formatDate = (date) => {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(date).toLocaleDateString('en-US', options);
}
