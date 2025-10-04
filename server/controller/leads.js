const Leads = require("../models/leadsSchemaModel");

async function addLeads(req, res) {
  try {
    const result = await Leads.findOne({ formId: req.body.formId });
    if (result) {
      result.leads.unshift(req.body);
      result.save().then(() => {
        res.send({ status: "success" });
      });
    } else {
      let lead = new Leads();
      lead.formId = req.body.formId;
      lead.leads = [req.body];
      lead.save().then(() => {
        res.send({ status: "success" });
      });
    }
  } catch (error) {
    console.log(error);
    res.status(400).json({ error: error.message });
  }
}

async function getLeads(req, res) {
  try {
    const result = await Leads.findOne({ formId: req.params.id });
    if (result && result.leads) {
      res.send(result.leads);
    } else {
      res.send([]);
    }
  } catch (error) {
    console.log(error);
    res.status(400).json({ error: error.message });
  }
}

module.exports = { addLeads, getLeads };
