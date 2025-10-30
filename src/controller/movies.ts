import { Request, Response } from 'express';
import { Movie } from "../models/index"

const recordMovieSearch = async (req: Request, res: Response) => {

    const { searchTerm } = req.query;
    const { movieId, title, posterUrl } = req.body;

    try {
        const existing = await Movie.findOne({ movieId });
        if (existing) {
            existing.count += 1;
            existing.lastSearchedAt = new Date();
            await existing.save();
            return existing;
        }
        const newMovie = new Movie({
            movieId,
            title,
            posterUrl,
            count: 1,
            lastSearchedAt: new Date(),
            searchTerms: searchTerm
        });
        await newMovie.save();
        return newMovie;
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

const getTrendingMovies = async (limit = 10) => {
  const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

  const trending = await Movie.aggregate([
    {
      $match: {
        lastSearchedAt: { $gte: oneWeekAgo },
      },
    },
    {
      $addFields: {
        score: {
          // Weighted formula: recent + frequent
          $add: [
            "$count",
            {
              $divide: [
                { $subtract: [Date.now(), { $toLong: "$lastSearchedAt" }] },
                1000 * 60 * 60 * 24,
              ],
            },
          ],
        },
      },
    },
    { $sort: { score: -1 } },
    { $limit: limit },
  ]);

  return trending;
};


export {
  recordMovieSearch,
  getTrendingMovies
}