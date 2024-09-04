export async function fetchBusinessesByCampus(campus) {
  try {
    const response = await fetch(`/api/db/businesses/?campus=${campus}`);
    if (response.ok) {
      const data = await response.json();
      return data.data;
    }
  } catch (error) {
    throw new Error(error.message);
  }
}

export async function fetchReviewsByBusinessId(businessId) {
  try {
    const response = await fetch(`/api/db/reviews/?business_id=${businessId}`);
    if (response.ok) {
      const data = await response.json();
      return data.data;
    }
  } catch (error) {
    throw new Error(error.message);
  }
}

// fetching reviews by order
export async function fetchReviewsByFilter(businessId, sortingOrder, starRating) {
  try {
    const response = await fetch(`/api/db/reviews/?business_id=${businessId}&rating=${starRating}&sortingOrder=${sortingOrder}`);
    if (response.ok) {
      const data = await response.json();
      return data.data;
    }
  } catch (error) {
    throw new Error(error.message);
  }
}

// export async function fetchReviewsByStars(id, starRating) {
//   try {
//     const response = await fetch(`/api/db/reviews/?business_id=${id}&rating=${starRating}`);
//     if (response.ok) {
//       const data = await response.json();
//       return data.data;
//     }
//   } catch (error) {
//     throw new Error(error.message);
//   }
// }

export async function fetchAggregatedBusinessReviews(id) {
  try {
    const response = await fetch(`/api/db/reviews/?business_id=${id}&aggregate=true`);
    if (response.ok) {
      const data = await response.json();
      return data.data;
    }
  } catch (error) {
    throw new Error(error.message);
  }
}