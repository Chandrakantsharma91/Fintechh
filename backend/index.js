// require("dotenv").config();

// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");

// const { HoldingsModel } = require("./model/HoldingsModel");
// const { PositionsModel } = require("./model/PositionModel");
// // const { OrdersModel } = require("./model/OrdersModel");
// // const OrdersModel = require("./model/OrdersModel");

// const { OrdersModel } = require("./model/OrdersModel");



// const PORT = process.env.PORT || 3002;
// const uri = process.env.MONGO_URL;

// const app = express();

// // ===== MIDDLEWARE =====
// app.use(cors());
// app.use(express.json()); // Parse JSON bodies
// app.use(express.urlencoded({ extended: true })); // Parse form-data & URL-encoded

// // Debug to check incoming payloads
// app.use((req, res, next) => {
//   console.log("Headers:", req.headers);
//   console.log("Body:", req.body);
//   next();
// });

// // ===== ROUTES =====
// app.get("/allholdings", async (req, res) => {
//   const allHoldings = await HoldingsModel.find({});
//   res.json(allHoldings);
// });

// app.get("/allpositions", async (req, res) => {
//   const allPositions = await PositionsModel.find({});
//   res.json(allPositions);
// });

// app.post("/newOrder", async (req, res) => {
//   try {
//     const newOrder = new OrdersModel({
//       name: req.body.name,
//       qty: req.body.qty,
//       price: req.body.price,
//       mode: req.body.mode,
//     });

//     await newOrder.save();
//     res.status(201).send("Order saved!");
//   } catch (error) {
//     console.error(error);
//     res.status(500).send("Error saving order");
//   }
// });

// // ===== DB & START SERVER =====
// mongoose
//   .connect(uri)
//   .then(() => {
//     console.log("DB Connected");
//     app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
//   })
//   .catch((err) => console.log(err));




require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Correct model imports (NO destructuring)
// const HoldingsModel = require("./model/HoldingsModel");
const { HoldingsModel } = require("./model/HoldingsModel");

const PositionsModel = require("./model/PositionModel");
const OrdersModel = require("./model/OrdersModel");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Debug log incoming requests
app.use((req, res, next) => {
  console.log("Headers:", req.headers);
  console.log("Body:", req.body);
  next();
});

// ROUTES
app.get("/allholdings", async (req, res) => {
  const allHoldings = await HoldingsModel.find({});
  res.json(allHoldings);
});

app.get("/allpositions", async (req, res) => {
  try {
    const allPositions = await PositionsModel.find({});
    res.json(allPositions);
  } catch (error) {
    res.status(500).send("Error fetching positions");
  }
});

app.get("/allorders", async (req, res) => {
  try {
    const allOrders = await OrdersModel.find({});
    res.json(allOrders);
  } catch (error) {
    res.status(500).send("Error fetching orders");
  }
});

app.post("/neworder", async (req, res) => {
  try {
    const newOrder = new OrdersModel({
      name: req.body.name,
      qty: req.body.qty,
      price: req.body.price,
      mode: req.body.mode
    });

    await newOrder.save();
    res.status(201).send("Order saved!");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error saving order");
  }
});

mongoose
  .connect(uri)
  .then(() => {
    console.log("DB Connected");
    app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
  })
  .catch((err) => console.log("DB error ->", err));
