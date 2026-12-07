import mongoose from "mongoose";
import schema from "./schema";
const model = mongoose.model("AsmModel", schema);
export default model;