CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE authors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE
);

CREATE TABLE books (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255),
    author_id INT,
    category_id INT,
    FOREIGN KEY (author_id) REFERENCES authors(id),
    FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE borrowers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    child_name VARCHAR(255),
    age INT
);

CREATE TABLE borrows (
    id INT AUTO_INCREMENT PRIMARY KEY,
    borrower_id INT,
    book_id INT,
    borrow_date DATE,
    return_date DATE,
    FOREIGN KEY (borrower_id) REFERENCES borrowers(id),
    FOREIGN KEY (book_id) REFERENCES books(id)
);
INSERT INTO categories (name) VALUES
('Picture Book'), ('Bedtime Story'), ('Alphabet Book'),
('Rhyme'), ('Storybook'), ('Science'), ('Adventure'), ('Fantasy');

INSERT INTO authors (name) VALUES
('Eric Carle'), ('Margaret Wise Brown'), ('Bill Martin Jr.'),
('Maurice Sendak'), ('Dr. Seuss'), ('Don Freeman'),
('Ezra Jack Keats'), ('Laura Numeroff'), ('Roald Dahl'), ('J.K. Rowling');

INSERT INTO books (title, author_id, category_id) VALUES
('The Very Hungry Caterpillar', 1, 1),
('Goodnight Moon', 2, 2),
('Brown Bear, Brown Bear, What Do You See?', 3, 1);

INSERT INTO borrowers (child_name, age) VALUES
('Adam', 7), ('Sara', 6);

INSERT INTO borrows (borrower_id, book_id, borrow_date, return_date) VALUES
(1, 1, '2025-01-10', '2025-01-17');
