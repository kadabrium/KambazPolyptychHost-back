import {type Express, type Request, type Response} from "express";

const assignment = {
  id: 1,
  title: "NodeJS Assignment",
  description: "Create a NodeJS server with ExpressJS",
  due: "2021-10-10",
  completed: false,
  score: 0,
};

const module = {
  id: 102,
  name: "ExpressJS HTTP Routing",
  description: "Send objects through Express HTTP routes",
  course: "5610"
};

export default function WorkingWithRemoteObjects(app: Express) {
  const getAssignment = (req: Request, res: Response) => {
    res.json(assignment);
  };
  app.get("/lab5/assignment", getAssignment);

  const getAssignmentTitle = (req, res) => {
    res.json(assignment.title);
  };
  app.get("/lab5/assignment/title", getAssignmentTitle);

  const setAssignmentTitle = (req, res) => {
    const { newTitle } = req.params;
    assignment.title = newTitle;
    res.json(assignment);
  };
  app.get("/lab5/assignment/title/:newTitle", setAssignmentTitle);

  const setAssignmentScore = (req, res) => {
    const { newScore } = req.params;
    assignment.score = parseInt(newScore);
    res.json(assignment);
  };
  app.get("/lab5/assignment/score/:newScore", setAssignmentScore);

  const setAssignmentCompleted = (req, res) => {
    const { newCompleted } = req.params;
    assignment.completed = newCompleted === "true";
    res.json(assignment);
  };
  app.get("/lab5/assignment/completed/:newCompleted", setAssignmentCompleted);

  // module
  const getModule = (req: Request, res: Response) => {
    res.json(module);
  };
  app.get("/lab5/module", getModule);

  const getModuleName = (req, res) => {
    res.json(module.name);
  };
  app.get("/lab5/module/name", getModuleName);

  const setModuleName = (req, res) => {
    const { newTitle } = req.params;
    module.name = newTitle;
    res.json(module);
  };
  app.get("/lab5/module/name/:newName", setModuleName);

  const setModuleDesc = (req, res) => {
    const { newDesc } = req.params;
    module.description = newDesc;
    res.json(module);
  };
  app.get("/lab5/module/name/:newDesc", setModuleDesc);
}