const express = require("express");
const router = express.Router();
const stor = require("../public/books/storage");

// Список всех книг - HTML страница или JSON
router.get("/books", (req, res) => {
  const { book } = stor;
  
  // Если запрос от браузера - возвращаем HTML
  if (req.accepts("html")) {
    res.render("index", { books: book });
  } else {
    // Если API запрос - возвращаем JSON
    res.json(book);
  }
});

// Страница создания книги
router.get("/books/create", (req, res) => {
  res.render("create");
});

module.exports = router;
