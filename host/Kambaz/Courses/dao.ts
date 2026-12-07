import { v4 as uuidv4 } from "uuid";
import model from "./model";
/* model returns:
A Query from find, findById, updateOne, deleteOne, findByIdAndDelete and similar. This is not a Promise. 
It's an object describing a query, and it has a .then() method, so await treats it like a Promise. 
The query only goes to the database when something calls .then() (which await does) or .exec().

A real Promise from model.create(...). The insert starts as soon as you call it */
export default function CoursesDao() {

  function findAllCourses() {
    return model.find({}, { name: 1, description: 1, image: 1 });
  }

  function findCourseById(courseId) {
    return model.findById(courseId);
  }

  function createCourse(course) {
    const newCourse = { ...course, _id: uuidv4() };
    return model.create(newCourse);
  }

  function deleteCourse(courseId) {
    return model.deleteOne({ _id: courseId });
  }

  function updateCourse(courseId, courseUpdates) {
    return model.updateOne({ _id: courseId }, { $set: courseUpdates });
  }

  return { findAllCourses, findCourseById,
    createCourse, deleteCourse,
    updateCourse
   };
}
