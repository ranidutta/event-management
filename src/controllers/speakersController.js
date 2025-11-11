const getSpeakerAttendees  = require('../services/speakers.service.js');
const { StatusCodes } = require("http-status-codes");
const {AppError} = require("../middlewares/appError");

async function speakerAttendees(req, res, next) {
  try {
    if(!req.params.id || req.params.id < 0 || req.params.id === NaN || req.params.id == null || Number.isNaN(+req.params.id)) {
      throw new AppError("Invalid Attendee Id.", StatusCodes.NOT_FOUND);
    }
    const data = await getSpeakerAttendees(req.params.id, req.query);
    res.status(StatusCodes.OK).json({
        status: "success",
        message: "Data fetched successfully.",
        data
    });
  } catch (err) { 
    next(err); 
  }
};

module.exports = speakerAttendees;