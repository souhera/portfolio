// -------------------- Setup --------------------
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
app.use(cors());
app.use(express.json());

// -------------------- MySQL Connection --------------------
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '*100#360380love',
  database: 'kids_library'
});

db.connect(err => {
  if (err) throw err;
  console.log("CONNECTED TO MYSQL");
});

// -------------------- GET All Books --------------------
app.get('/books', (req, res) => {
  const sql = `
    SELECT books.id, books.title, authors.name AS author, categories.name AS category
    FROM books
    JOIN authors ON books.author_id = authors.id
    JOIN categories ON books.category_id = categories.id
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// -------------------- POST Add Book --------------------
app.post('/books', (req, res) => {
  const { title, author, category } = req.body;

  if (!title || !author || !category) {
    return res.status(400).json({ error: 'Missing data' });
  }

  // التعامل مع المؤلف
  db.query('SELECT id FROM authors WHERE name = ?', [author], (err, authorRows) => {
    if (err) return res.status(500).json(err);

    const authorIdHandler = (authorId) => {
      // التعامل مع التصنيف
      db.query('SELECT id FROM categories WHERE name = ?', [category], (err, categoryRows) => {
        if (err) return res.status(500).json(err);

        const categoryIdHandler = (categoryId) => {
          // إضافة الكتاب
          const sqlInsert = 'INSERT INTO books (title, author_id, category_id) VALUES (?, ?, ?)';
          db.query(sqlInsert, [title, authorId, categoryId], (err, result) => {
            if (err) return res.status(500).json(err);

            // استرجاع الكتاب الجديد مع الاسماء
            const sqlSelect = `
              SELECT books.id, books.title, authors.name AS author, categories.name AS category
              FROM books
              JOIN authors ON books.author_id = authors.id
              JOIN categories ON books.category_id = categories.id
              WHERE books.id = ?
            `;
            db.query(sqlSelect, [result.insertId], (err, rows) => {
              if (err) return res.status(500).json(err);
              res.json(rows[0]);
            });
          });
        };

        if (categoryRows.length > 0) categoryIdHandler(categoryRows[0].id);
        else {
          db.query('INSERT INTO categories (name) VALUES (?)', [category], (err, resultCat) => {
            if (err) return res.status(500).json(err);
            categoryIdHandler(resultCat.insertId);
          });
        }
      });
    };

    if (authorRows.length > 0) authorIdHandler(authorRows[0].id);
    else {
      db.query('INSERT INTO authors (name) VALUES (?)', [author], (err, resultAuth) => {
        if (err) return res.status(500).json(err);
        authorIdHandler(resultAuth.insertId);
      });
    }
  });
});

// -------------------- DELETE Book --------------------
app.delete('/books/:id', (req, res) => {
  const bookId = req.params.id;
  db.query('DELETE FROM books WHERE id = ?', [bookId], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Book deleted' });
  });
});

// -------------------- Start Server --------------------
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
