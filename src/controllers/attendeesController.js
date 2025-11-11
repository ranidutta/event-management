
const getAttendeeDashboard = require('../services/attendees.service.js');
const { StatusCodes } = require("http-status-codes");
const {AppError} = require("../middlewares/appError");

async function attendeeDashboard(req, res, next) {
  try {
    console.log(req.params.id);
    if(!req.params.id || req.params.id < 0 || req.params.id === NaN || req.params.id == null || Number.isNaN(+req.params.id)) {
      throw new AppError("Invalid Attendee Id.", StatusCodes.NOT_FOUND);
    }
    const data = await getAttendeeDashboard(req.params.id);
    res.status(StatusCodes.OK).json({
        status: "success",
        message: "Data fetched successfully.",
        data
    });
  } catch (err) { 
     next(err);
  }
};

module.exports = attendeeDashboard;