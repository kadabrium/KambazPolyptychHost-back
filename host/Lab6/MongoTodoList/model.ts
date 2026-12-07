import mongoose from "mongoose";
import schema from "./schema";
const model = mongoose.model("MongoTodoList", schema);
export default model;