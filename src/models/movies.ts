import { model, Schema, Document } from "mongoose";

interface IMovie extends Document {
  searchTerm: string;
  movieId: string;
  count: number;
  posterUrl: string;
  title: string;
  lastSearchedAt: Date;
}

const movieSchema = new Schema<IMovie>(
  {
    searchTerm: { type: String, required: true, index: true },
    movieId: { type: String, required: true },
    count: { type: Number, default: 1 },
    posterUrl: { type: String },
    title: { type: String },
    lastSearchedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const Movie = model<IMovie>("Movie", movieSchema);

export default Movie;
