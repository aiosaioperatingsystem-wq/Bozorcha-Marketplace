/**
 * Formats a numeric price into Uzbek So'm currency style.
 * Example: 16500000 -> "16 500 000 so'm"
 */
export const formatPrice = (price: number): string => {
  return price.toLocaleString('uz-UZ') + " so'm";
};

/**
 * Generates rating stars with empty and half stars.
 */
export const getStarRating = (rating: number): string => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5 ? '½' : '';
  return '★'.repeat(fullStars) + halfStar + '☆'.repeat(5 - Math.ceil(rating));
};
