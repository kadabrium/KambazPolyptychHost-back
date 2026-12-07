import mongoose from "mongoose";
// No _id path: Mongoose then generates an ObjectId on create, the same type
// Compass generates on import, so every document shares one _id type.
const schema = new mongoose.Schema({
  id: Number, // display number only; lookups use _id
  title: String,
  completed: Boolean,
  description: String
}, { collection: "Lab6", versionKey: false });
export default schema;
