const fs = require("fs");
const data = JSON.parse(fs.readFileSync("./dev-data/data/tours-simple.json"));

const checkId = (req, res, next, val) => {
  if (val * 1 > data.length) {
    return res.status(404).json({
      status: "fail",
      message: "Invalid ID"
    });
  }
  next();
};

const getAllTours = (req, res) => {
  res.status(200).json({
    status: "success",
    data
    
  });
};

const getTour = (req, res) => {
  const oneData = data.find(el => el.id === req.params.id * 1);
  if (!oneData) {
    return res.status(404).json({
      status: "fail",
      message: "Invalid ID"
    });
  }

  res.status(200).json({
    status: "success",
    data: oneData
  });
};

const createTour = (req, res) => {
  const newId = data[data.length - 1].id + 1;
  const newData = Object.assign({ id: newId }, req.body);
  data.push(newData);

  fs.writeFile("./dev-data/data/tours-simple.json", JSON.stringify(data), err => {
    res.status(201).json({
      status: "success",
      data: newData
    });
  });
};

const updateTour = (req, res) => {
  const id = req.params.id * 1;
  const tour = data.find(el => el.id === id);
  if (!tour) {
    return res.status(404).json({
      status: "fail",
      message: "Invalid ID"
    });
  }

  Object.assign(tour, req.body);

  fs.writeFile("./dev-data/data/tours-simple.json", JSON.stringify(data), err => {
    res.status(200).json({
      status: "success",
      data: tour
    });
  });
};

const deleteTour = (req, res) => {
  const id = req.params.id * 1;
  const tourIndex = data.findIndex(el => el.id === id);

  if (tourIndex === -1) {
    return res.status(404).json({
      status: "fail",
      message: "Invalid ID"
    });
  }

  data.splice(tourIndex, 1);

  fs.writeFile("./dev-data/data/tours-simple.json", JSON.stringify(data), err => {
    res.status(204).json({ status: "success", data: null });
  });
};

module.exports = {
  checkId,
  getAllTours,
  getTour,
  createTour,
  updateTour,
  deleteTour,
};
