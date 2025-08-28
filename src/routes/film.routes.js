const express = require("express");
const router = express.Router();
const Film = require("../models/film.model.js");
const { default: mongoose } = require("mongoose");

//MIDDLEWARE
const getFilm = async (req, res, next) => {
  let film;
  const { id } = req.params;

  if (!id.match(/^[0-9a-fA-F]{24}$/)) {
    return res.status(404).json({
      message: "Unvalid film ID",
    });
  }

  try {
    film = await Film.findById(id);
    if (!film) {
      return res.status(404).json({
        message: "Film not found",
      });
    }
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }

  res.film = film;
  next();
};

// GET ALL
router.get("/", async (req, res) => {
  try {
    const films = await Film.find();
    console.log("GET ALL", films);
    if (films.length === 0) {
      return res.status(204).json([]);
    }
    res.json(films);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST FILM
router.post("/", async (req, res) => {
  const { title, direction, genre, duration, publication_date } = req?.body;
  if (!title || !direction || !genre || !duration || !publication_date) {
    return res.status(400).json({
      message:
        "The fields title, direction, genre, duration and publication date are mandatory",
    });
  }

  const film = new Film({
    title,
    direction,
    genre,
    duration,
    publication_date,
  });

  try {
    const newFilm = await film.save();
    console.log(newFilm);
    res.status(201).json(newFilm);
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
});

// GET FILM
router.get("/:id", getFilm, async (req, res) => {
  res.json(res.film);
});

// PUT FILM
router.put("/:id", getFilm, async (req, res) => {
  try {
    const film = res.film;
    film.title = req.body.title || film.title;
    film.direction = req.body.direction || film.direction;
    film.genre = req.body.genre || film.genre;
    film.duration = req.body.duration || film.duration;
    film.publication_date = req.body.publication_date || film.publication_date;

    const updatedFilm = await film.save();
    res.json(updatedFilm);
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
});

// PATCH FILM
router.patch("/:id", getFilm, async (req, res) => {
  if (
    !req.body.title &&
    !req.body.direction &&
    !req.body.genre &&
    !req.body.duration &&
    !req.body.publication_date
  ) {
    res.status(400).json({
      message:
        "At least once of these fields must be submitted: title, direction, genre, duration, publication_date",
    });
  }

  try {
    const film = res.film;
    film.title = req.body.title || film.title;
    film.direction = req.body.direction || film.direction;
    film.genre = req.body.genre || film.genre;
    film.duration = req.body.duration || film.duration;
    film.publication_date = req.body.publication_date || film.publication_date;

    const updatedFilm = await film.save();
    res.json(updatedFilm);
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
});

// DELETE FILM
router.delete("/:id", getFilm, async (req, res) => {
  try {
    const film = res.film;
    await film.deleteOne({
      _id: film._id,
    });
    res.json({
      message: `The film "${film.title}" has been deleted`,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

module.exports = router;
