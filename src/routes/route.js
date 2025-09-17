import express from 'express';
import { getUrl, OriginalURL } from '../controller/url.controller.js';

const Router  = express.Router();

Router.post('/post-url', OriginalURL);
Router.get('/:urlId', getUrl);

export default Router;

// --- Explanation ---
// Import the Express framework to create a router and handle HTTP requests.
// Import controller functions for handling URL operations.
// Create a new Express router instance to define routes.
// Define a POST route '/post-url' that calls the OriginalURL controller to shorten a URL.
// Define a GET route '/:urlId' that calls the getUrl controller to retrieve the original URL from a shortened one.
// Export the router to be used in the main application.
