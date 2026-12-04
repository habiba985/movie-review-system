USE movie_review_db;

INSERT INTO Users (name, email, password_hash, role) VALUES
('Admin Habiba', 'admin@moviereview.com', 'hash_admin_123', 'admin'),
('Rahim Uddin',  'rahim@example.com',     'hash_rahim_123', 'user'),
('Sadia Islam',  'sadia@example.com',     'hash_sadia_123', 'user'),
('Tanvir Ahmed', 'tanvir@example.com',    'hash_tanvir_123','user'),
('Mim Akter',    'mim@example.com',       'hash_mim_123',   'user');

INSERT INTO Directors (name, nationality, birth_year) VALUES
('Christopher Nolan', 'British-American', 1970),
('Bong Joon-ho',      'South Korean',     1969),
('Rajkumar Hirani',   'Indian',           1962),
('Frank Darabont',    'American',         1959);

INSERT INTO Genres (genre_name) VALUES
('Action'), ('Drama'), ('Sci-Fi'), ('Thriller'), ('Comedy');

INSERT INTO Movies (title, release_year, duration_min, description, poster_url, director_id) VALUES
('Inception', 2010, 148, 'A thief enters people''s dreams to steal secrets.', 'posters/inception.jpg', 1),
('Interstellar', 2014, 169, 'Astronauts travel through a wormhole to save humanity.', 'posters/interstellar.jpg', 1),
('Parasite', 2019, 132, 'A poor family infiltrates a wealthy household.', 'posters/parasite.jpg', 2),
('3 Idiots', 2009, 170, 'Three engineering students challenge the education system.', 'posters/3idiots.jpg', 3),
('The Shawshank Redemption', 1994, 142, 'Two prisoners form a friendship over many years.', 'posters/shawshank.jpg', 4);

INSERT INTO Movie_Genres (movie_id, genre_id) VALUES
(1,1),(1,3),(1,4),
(2,2),(2,3),
(3,2),(3,4),
(4,2),(4,5),
(5,2);

INSERT INTO Reviews (user_id, movie_id, rating, comment) VALUES
(2, 1, 9,  'Mind-blowing story and great visuals.'),
(3, 1, 8,  'A bit confusing but amazing.'),
(4, 1, 10, 'My all-time favourite.'),
(2, 2, 9,  'Emotional and visually stunning.'),
(3, 3, 10, 'A masterpiece with a sharp message.'),
(5, 3, 9,  'Very unpredictable.'),
(4, 4, 9,  'Funny and inspiring.'),
(5, 4, 8,  'Loved the friendship theme.'),
(2, 5, 10, 'Perfect storytelling.');

INSERT INTO Actors (name, birth_year, nationality) VALUES
('Leonardo DiCaprio', 1974, 'American'),
('Joseph Gordon-Levitt', 1981, 'American'),
('Matthew McConaughey', 1969, 'American'),
('Anne Hathaway', 1982, 'American'),
('Song Kang-ho', 1967, 'South Korean'),
('Choi Woo-shik', 1990, 'South Korean'),
('Aamir Khan', 1965, 'Indian'),
('R. Madhavan', 1970, 'Indian'),
('Tim Robbins', 1958, 'American'),
('Morgan Freeman', 1937, 'American');

INSERT INTO Movie_Cast (movie_id, actor_id, character_name) VALUES
(1, 1, 'Cobb'),
(1, 2, 'Arthur'),
(2, 3, 'Cooper'),
(2, 4, 'Brand'),
(3, 5, 'Kim Ki-taek'),
(3, 6, 'Kim Ki-woo'),
(4, 7, 'Rancho'),
(4, 8, 'Farhan'),
(5, 9, 'Andy Dufresne'),
(5, 10, 'Red');

INSERT INTO Watchlist (user_id, movie_id) VALUES (2, 3), (2, 5), (3, 1), (4, 2);

INSERT INTO Review_Likes (user_id, review_id) VALUES (3, 1), (4, 1), (5, 1), (2, 5);