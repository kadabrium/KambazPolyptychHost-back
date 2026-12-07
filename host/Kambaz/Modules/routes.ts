import {type Express, type Request, type Response} from "express";
import ModulesDao from "./dao";


export default function ModuleRoutes(app: Express) {
  const dao = ModulesDao();

  const findModulesForCourse = async(req: Request, res: Response) => {
    const { courseId } = req.params;
    res.json(await dao.findModulesForCourse(courseId as string));
  };
  app.get("/api/courses/:courseId/modules", findModulesForCourse);

  const createModuleForCourse = async (req, res) => {
    const { courseId } = req.params;
    const module = { ...req.body, course: courseId };
    const newModule = await dao.createModule(module);
    res.json(newModule);
  };
  app.post("/api/courses/:courseId/modules", createModuleForCourse);

  const deleteModule = async (req, res) => {
    const { moduleId } = req.params;
    await dao.deleteModule(moduleId);
    res.sendStatus(200);
  };
  app.delete("/api/modules/:moduleId", deleteModule);

  const updateModule = async (req, res) => {
    const { moduleId } = req.params;
    const status = await dao.updateModule(moduleId, req.body);
    res.json(status);
  };
  app.put("/api/modules/:moduleId", updateModule);

}

