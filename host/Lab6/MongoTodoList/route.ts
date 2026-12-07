/*let todos = [
  { id: 1, title: "Task 1", completed: false, description: "HTTP Routing" },
  { id: 2, title: "Task 2", completed: true, description: "Fetch and Axios" },
  { id: 3, title: "Task 3", completed: false, description: undefined },
  { id: 4, title: "Task 4", completed: true },
];*/
import TodoDao from "./dao";
import {type Response} from "express"
const dbStatus = process.env.DATABASE_CONNECTION_STRING;

export default function MongoTodoListRoute(app) {
  
  const getDbStatus = (req, res) => {
    const active = (dbStatus != null && dbStatus != undefined);
    res.json({
      mongo: active,
      database: active? "configured":"not configured",
      "note": `DATABASE_CONNECTION_STRING is ${active?"":"not "}set.`
    })
  }
  app.get("/lab6/status", getDbStatus);

  const todoDao = TodoDao();

  const getTodos = async (req, res) => {
    res.json(await todoDao.getAll());
  };
  app.get("/lab6/todos", getTodos);

  // Must be registered before todos/:id, or ":id" captures "completed"
  const getCompleted = async (req, res) => {
    res.json(await todoDao.getCompleted());
  };
  app.get("/lab6/todos/completed", getCompleted);

  const getTodoById = async (req, res) => {
    const { id } = req.params;

    res.json(await todoDao.getById(id));
  };
  app.get("/lab6/todos/:id", getTodoById);



  const postNewTodo = async (req, res: Response) => {
    res.status(201);
    res.json(await todoDao.add(req.body)); 
  };
  app.post("/lab6/todos", postNewTodo);


  const updateTodo = async (req, res) => {
    const updatedList = await todoDao.update(req.body);
    if (updatedList) {
      res.json(updatedList);
    } else {
      res.sendStatus(404);
    }
  };
  app.put("/lab6/todos/:id", updateTodo);

  const toggleCompleted = async (req, res) => {
    const { id } = req.params;
    const updatedTodo = await todoDao.toggleCompleted(id);
    if (updatedTodo) {
      res.json(updatedTodo);
    } else {
      res.sendStatus(404);
    }
  };
  app.patch("/lab6/todos/:id/toggle", toggleCompleted);


  const deleteTodo = async (req, res) => {
    const { id } = req.params;
    
    await todoDao.remove(id);
    res.sendStatus(200);
  };
  app.delete("/lab6/todos/:id", deleteTodo);
  

}