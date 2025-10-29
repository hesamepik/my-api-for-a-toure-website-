const express = require("express");
const app = express();


app.use(express.static( `${__dirname}/public`));
const route = require("../tabiat/controls/tourRoutes");

app.use("/api/v1/tours", route);

app.listen(8000, () => console.log("Server running..."));
