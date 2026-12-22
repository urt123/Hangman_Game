CREATE DATABASE IF NOT EXISTS hangman_db
  CHARACTER SET utf8mb4;

USE hangman_db;

-- Notun column lagche, tai purono table muche notun kore banano hocche
-- (ager test game history muche jabe)
DROP TABLE IF EXISTS game_results;

CREATE TABLE game_results (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  player_name   VARCHAR(50) NOT NULL,
  score         INT UNSIGNED NOT NULL DEFAULT 0,
  difficulty    ENUM('Easy','Medium','Hard') NOT NULL,
  category      VARCHAR(50) NOT NULL,
  status        ENUM('Win','Loss') NOT NULL,
  wrong_guesses TINYINT UNSIGNED NOT NULL,
  hints_used    TINYINT UNSIGNED NOT NULL DEFAULT 0,
  played_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT chk_wrong CHECK (wrong_guesses <= 3),
  INDEX idx_player (player_name, played_at)
);