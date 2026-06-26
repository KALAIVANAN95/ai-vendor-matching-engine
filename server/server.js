const express = require("express");
const cors = require("cors");
const vendors = require("./data/vendors");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Vendor Matching API is Running...");
});
app.get("/vendors", (req, res) => {
  res.json(vendors);
});

app.post("/match-vendors", (req, res) => {
  const { eventType, city, budget } = req.body;

  const matchedVendors = vendors
    .filter((vendor) => {
      return (
        vendor.eventType === eventType &&
        vendor.city === city &&
        vendor.budget <= Number(budget)
      );
    })
    .sort((a, b) => b.rating - a.rating);

  res.json(matchedVendors);
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});