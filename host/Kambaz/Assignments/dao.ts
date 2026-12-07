import { v4 as uuidv4 } from "uuid";
import model from "./model";

export default function AssignmentsDao() {

  const findAssignmentsForCourse = (courseId) => {
    return model.find({ course: courseId });
  }

  const createAssignment = (assignment) => {
    const created = { ...assignment, _id: uuidv4() };
    return model.create(created);
  };

  const updateAssignment = (assignmentId, updates) => {
    return model.findByIdAndUpdate(assignmentId, updates, { new: true });
  };
  const deleteAssignment = (assignmentId) => {
    return model.findByIdAndDelete(assignmentId);
  };
  return {
    findAssignmentsForCourse,
    createAssignment,
    updateAssignment,
    deleteAssignment,
  };
}
