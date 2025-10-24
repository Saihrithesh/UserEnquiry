let express = require("express");
let app = express();
let cors = require("cors");
require("dotenv").config();
var mongoose = require("mongoose");
const { enquiryRouter } = require("./App/routes/web/enquiryRoutes");
app.use(express.json());
app.use(cors());
app.use("/api/website/enquiry", enquiryRouter); //Route

mongoose
  .connect(process.env.DBURL)
  .then(() => {
    console.log("connected to DB");
    app.listen(process.env.PORT || 3000, () => {
      console.log("Server is running");
    });
  })
  .catch((err) => {
    console.log(err);
  });
