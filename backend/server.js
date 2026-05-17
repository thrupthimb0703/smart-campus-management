const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

/* Middleware */

app.use(cors());
app.use(express.json());

/* MongoDB Connection */

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected 🚀");
  })
  .catch((err) => {
    console.log("MongoDB Error:", err);
  });

/* Schema */

const complaintSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true,
  },

  department: {
    type: String,
    required: true,
  },

  complaint: {
    type: String,
    required: true,
  },

  status: {
    type: String,
    default: "Pending",
  },

});

/* Model */

const Complaint = mongoose.model(
  "Complaint",
  complaintSchema
);

/* Home Route */

app.get("/", (req, res) => {

  res.send("Backend Running 🚀");

});

/* Add Complaint */

app.post("/add-complaint", async (req, res) => {

  try {

    console.log("Received Data:", req.body);

    const newComplaint = new Complaint({

      name: req.body.name,

      department: req.body.department,

      complaint: req.body.complaint,

    });

    await newComplaint.save();

    console.log("Complaint Saved ✅");

    res.status(201).json({

      success: true,

      message: "Complaint Added Successfully",

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

});

/* Get Complaints */

app.get("/complaints", async (req, res) => {

  try {

    const complaints = await Complaint.find();

    console.log("Fetched Complaints:", complaints);

    res.json(complaints);

  } catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,

      message: "Error Fetching Complaints",

    });

  }

});

/* Server */

const PORT = 5000;

app.listen(PORT, () => {

  console.log(`Server running on port ${PORT}`);

});