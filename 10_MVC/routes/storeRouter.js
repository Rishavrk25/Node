import express from "express";
import { about, getBookings, getFavourites, getHome, getIndex } from "../controllers/storeController.js";

const storeRouter = express.Router();

storeRouter.get("/", getIndex);

storeRouter.get("/about", about);

storeRouter.get("/bookings", getBookings);

storeRouter.get("/homes", getHome);
storeRouter.get("/favourite",getFavourites);

export default storeRouter;
