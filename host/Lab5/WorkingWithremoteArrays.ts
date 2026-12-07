
let todos = [
  { id: 1, title: "Task 1", completed: false, description: "HTTP Routing" },
  { id: 2, title: "Task 2", completed: true, description: "Fetch and Axios" },
  { id: 3, title: "Task 3", completed: false, description: undefined },
  { id: 4, title: "Task 4", completed: true },
];

export default function WorkingWithRemoteArrays(app) {
  
  const getTodoById = (req, res) => {
    const { id } = req.params;
    const todo = todos.find((t) => t.id === parseInt(id));
    res.json(todo);
    };
  
  app.get("/lab5/todos/:id", getTodoById);

  const getTodos = (req, res) => {
    const { completed } = req.query;
    if (completed !== undefined) {
      const completedBool = completed === "true";
      res.json(todos.filter((t) => t.completed === completedBool));
      return;
    }
    res.json(todos);
  };
  app.get("/lab5/todos", getTodos);

  const createNewTodo = (req, res) => {
    const newTodo = {
      id: new Date().getTime(),
      title: "New Task",
      completed: false,
    };
    todos.push(newTodo);
    res.json(todos);
  };
  app.get("/lab5/todos/create", createNewTodo);
  app.get("/lab5/todos/:id", getTodoById);

  const removeTodo = (req, res) => {
    const { id } = req.params;
    const todoIndex = todos.findIndex((t) => t.id === parseInt(id));
    todos.splice(todoIndex, 1);
    res.json(todos);
  };
  app.get("/lab5/todos/:id/delete", removeTodo);

  const updateTodoTitle = (req, res) => {
    const { id, title } = req.params;
    const todo = todos.find((t) => t.id === parseInt(id));
    todo.title = title;
    res.json(todos);
  };
  app.get("/lab5/todos/:id/title/:title", updateTodoTitle);
  
  const updateCompleted = (req, res) => {
    const { id, completed } = req.params;
    const todo = todos.find((t) => t.id === parseInt(id));
    todo.completed = completed === "true";
    res.json(todos);
  };
  app.get("/lab5/todos/:id/completed/:completed", updateCompleted);

  const updateDesc = (req, res) => {
    const { id, desc } = req.params;
    const todo = todos.find((t) => t.id === parseInt(id));
    todo.description = desc;
    res.json(todos);
  };
  app.get("/lab5/todos/:id/description/:description", updateDesc);

  // ---- non-get -----
  const postNewTodo = (req, res) => {
    const newTodo = { ...req.body, id: new Date().getTime() };
    todos.push(newTodo);
    res.json(newTodo);
  };
  app.get("/lab5/todos/create", createNewTodo);
  app.post("/lab5/todos", postNewTodo);

  const updateTodo = (req, res) => {
    const { id } = req.params;
    const todoIndex = todos.findIndex((t) => t.id === parseInt(id));
    if (todoIndex === -1) {
      res.status(404).json({ message: `Unable to update Todo with ID ${id}` });
      return;
    }
    todos = todos.map((t) => (t.id === parseInt(id) ? { ...t, ...req.body } : t));
    res.sendStatus(200);
  };
  app.put("/lab5/todos/:id", updateTodo);

  const deleteTodo = (req, res) => {
    const { id } = req.params;
    const todoIndex = todos.findIndex((t) => t.id === parseInt(id));
    if (todoIndex === -1) {
      res.status(404).json({ message: `Unable to delete Todo with ID ${id}` });
      return;
    }
    todos.splice(todoIndex, 1);
    res.sendStatus(200);
  };
  app.delete("/lab5/todos/:id", deleteTodo);
  app.get("/lab5/todos/:id/delete", removeTodo);

  

}