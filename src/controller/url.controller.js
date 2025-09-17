import { nanoid } from "nanoid";
import validUrl from "valid-url";
import Url from "../models/url.model.js";

export const OriginalURL = async (req, res, next) => {
  // console.log('OriginalURL REQ', req);

  const { originalurl } = req.body;
  const urlIdlength = 8;

  try {
    if (!validUrl.isUri(originalurl)) {
      return res.status(400).json({ message: "Invalid Original Url" });
    }
    const urlId = nanoid(urlIdlength);
    const shorturl = `${process.env.BASE_URL}/${urlId}`;

    const url = await Url.create({ originalurl, shorturl, urlId });
    res.status(201).json(url);
    next();
  } catch (error) {
    next();
    console.error("Error in OriginalURL middleware:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

export const getUrl = async (req, res, next) => {
  const { urlId } = req.params;

  try {
    const url = await Url.findOne({ urlId: urlId });
    if (!url) {
      return res.status(404).json({ message: "No URL Found" });
    }

    url.clicks++;
    await url.save();

    res.redirect(url.originalurl);
    next();
  } catch (error) {
    next(error);
  }
};

/// Note: Steps performed in OriginalURL function
// 1. Extracts 'originalurl' from request body.
// 2. Validates if 'originalurl' is a valid URI using 'valid-url'.
// 3. Generates a unique short ID using 'nanoid'.
// 4. Constructs a short URL using BASE_URL and the generated ID.
// 5. Saves the original URL, short URL, and ID to the database (Url model).
// 6. Returns the created URL object in the response with status 201.
// 7. Calls 'next()' to pass control to the next middleware.
// 8. Handles errors by logging and sending a 500 response if any exception occurs.

// Note: Steps performed in getUrl function
// 1. Extracts 'urlId' from request parameters.
// 2. Searches the database for a URL document matching the 'urlId'.
// 3. If not found, responds with 404 and message "No URL Found".
// 4. If found, increments the 'clicks' count and saves the document.
// 5. Redirects the user to the original URL.
// 6. Calls 'next()' to pass control to the next middleware.
// 7. Handles errors by passing them to the next error handler.
