const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
  {
    leads: { type: [Object], required: true },
    formId: { type: String, required: true },
  },
  { timestamps: true }
);

const Leads = mongoose.model("Leads", leadSchema);

module.exports = Leads;
