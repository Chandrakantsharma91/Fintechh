const mongoose = require("mongoose");
const { PositionSchema } = require("../schemas/PositionSchema");

const PositionsModel = mongoose.models.Position || mongoose.model("Position", PositionSchema);

module.exports = { PositionsModel };
