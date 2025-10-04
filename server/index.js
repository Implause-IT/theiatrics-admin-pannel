const express = require("express");
const PORT = 8080;
const bodyParser = require("body-parser");
const connectToDatabase = require("./utils/connectToDb");
const leadsRoute = require("./router/leadsRouter");
const loginRoute = require("./router/loginRouter");
const authenticateRoute = require("./router/authenticated");
const createAdminAccount = require("./script/createAdminAccount");
const cors = require("cors");
require("dotenv").config();

const server = express();

connectToDatabase();
// createAdminAccount();

server.use((req, res, next) => {
  res.header({ "Access-Control-Allow-Origin": "*" });
  next();
});

const corsOptions = {
  origin: [process.env.ADMIN_HOST_URL, process.env.INTERIOR_FRONTED_HOST_URL],
};

server.use(cors(corsOptions));
server.use(bodyParser.json());

server.use("/", loginRoute);
server.use("/", authenticateRoute);

server.use("/", leadsRoute);

server.listen(PORT, () => {
  console.log("listen on PORT:", PORT);
});
