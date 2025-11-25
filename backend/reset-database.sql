-- Complete Database Reset Script for Polling Application
-- Run this script in MySQL to completely reset the database

-- Drop the database if it exists
DROP DATABASE IF EXISTS polling_app;

-- Create a fresh database
CREATE DATABASE polling_app;

-- Verify the database was created
SHOW DATABASES LIKE 'polling_app';

-- The application will automatically create all tables via Flyway migrations
-- when you start the Spring Boot application with: mvn spring-boot:run
