import { Router } from "express";
import { getTrendingMovies, recordMovieSearch } from "../controller/movies";

const router = Router();

router.post("/record/search", recordMovieSearch);
router.get("/trending/movies", getTrendingMovies);

export default router;
