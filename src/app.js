const express = require("express");
const cors = require("cors");
const attendeesRoutes = require("./routes/attendees");
const speakersRoutes = require("./routes/speakers");
const {AppError} = require("./middlewares/appError");
const globalErrorHandler = require('./middlewares/globalErrorHandler');

const app = express();
app.use(cors({
  origin: ["http://localhost:4200"],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));
app.use(express.json());

app.use('/attendees', attendeesRoutes);
app.use('/speakers', speakersRoutes);
app.use((req, res, next) => {
    next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});
app.use(globalErrorHandler);

module.exports = app;