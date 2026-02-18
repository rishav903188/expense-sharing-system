const express = require("express");
const fs = require("fs");

const router = express.Router();

router.delete("/", (req, res) => {
  const emptyData = {
    members: [],
    expenses: [],
    settlements: [],
  };

  fs.writeFileSync("data.json", JSON.stringify(emptyData, null, 2));

  res.json({ message: "All data reset successfully" });
});

module.exports = router;
