import mongoose from "mongoose";

const asmSchema = new mongoose.Schema({
  _id: String,
  title: String,
  course: String,
  description: String,
  points: Number,
  available: Date,
  due: Date,

},
{ collection: "assignments" });
export default asmSchema;