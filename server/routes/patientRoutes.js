const express = require("express");
const router = express.Router();

const {
  addPatient,
  getPatients,
  updatePatient,
  deletePatient,
} = require("../controllers/patientController");

// Add Patient
router.post("/add", addPatient);

// Get All Patients
router.get("/", getPatients);

// Update Patient
router.put("/update/:id", updatePatient);

// Delete Patient
router.delete("/delete/:id", deletePatient);

module.exports = router;