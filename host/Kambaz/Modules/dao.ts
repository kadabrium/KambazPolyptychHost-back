import { v4 as uuidv4 } from "uuid";
import model from "./model";

export type CourseModule = {
  _id: string;
  name: string;
  description: string;
  course: string;
};

export default function ModulesDao() {
  function findModulesForCourse(courseId: string) {
    return model.find({ course: courseId });
  }

  function createModule(module: CourseModule) {
    const newModule = { ...module, _id: uuidv4() };
    return model.create(newModule);
  }

  function deleteModule(moduleId: string) {
    return model.deleteOne({ _id: moduleId });
  }

  function updateModule(moduleId: string, moduleUpdates: Partial<CourseModule>) {
    return model.updateOne({ _id: moduleId }, { $set: moduleUpdates });
  }

  return {
    findModulesForCourse,
    createModule,
    deleteModule,
    updateModule
   };
}
