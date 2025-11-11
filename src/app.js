const express = require("express");
const cors = require("cors");
const attendeesRoutes = require("./routes/attendees");
const speakersRoutes = require("./routes/speakers");
const { StatusCodes } = require("http-status-codes");
const {AppError} = require("./middlewares/appError");
const globalErrorHandler = require('./middlewares/globalErrorHandler');

const app = express();
app.use(cors({
  origin: ["http://localhost:4200"],
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));
app.use(express.json());

app.use('/attendees', attendeesRoutes);
app.use('/speakers', speakersRoutes);
app.use((req, res, next) => {
    next(new AppError(`Can't find ${req.originalUrl} on this server!`, StatusCodes.NOT_FOUND));
});
app.use(globalErrorHandler);

module.exports = app;