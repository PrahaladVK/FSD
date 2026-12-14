-- Run once in phpMyAdmin (or the mysql client) to create the database.
CREATE DATABASE IF NOT EXISTS fullstackdev CHARACTER SET utf8mb4;
USE fullstackdev;

CREATE TABLE IF NOT EXISTS users_table (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Phone VARCHAR(15) NOT NULL,
    Email VARCHAR(255) NOT NULL UNIQUE,
    -- password_hash() output; needs room for future algorithms.
    Password VARCHAR(255) NOT NULL
);
