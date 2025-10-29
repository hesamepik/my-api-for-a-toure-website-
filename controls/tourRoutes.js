const express = require("express");

const{  checkId,getAllTours,getTour,createTour,updateTour,deleteTour}=require("../controls/tourController")
const route = express.Router();

// ✅ اتصال middleware برای پارامتر id
route.param("id", checkId);

// ✅ مسیرها
route
  .route("/")
  .get(getAllTours)
  .post(createTour);

route
  .route("/:id")
  .get(getTour)
  .patch(updateTour)
  .delete(deleteTour);

module.exports = route;
