// Gets the average rating from ratings systems
// ie. IMdB, Rotten Tomatoes and Metacritic
export const getAvgRating = (ratings: { Value: string }[] | undefined) => {
  if (!ratings) {
    return undefined;
  }

  let ratingTotal = 0;
  let numRatings = ratings.length;
  for (const rating of ratings) {
    let doubleVal = parseFloat(rating.Value);
    if (doubleVal <= 10) doubleVal *= 10;
    ratingTotal += doubleVal;
  }

  return (ratingTotal / numRatings).toFixed(2);
};
