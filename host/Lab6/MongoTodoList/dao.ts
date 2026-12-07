import model from "./model";

export default function TodoDao() {
  function getAll() {
      return model.find();
  }

  function getById(_id) {
      return model.findById(_id);
  }

  function getCompleted() {
      return model.find({ completed: true });
  }

  function remove(_id) {
      return model.findByIdAndDelete(_id);
  }

  // `id` is only a display number, so a repeat after a delete is harmless.
  async function add(todo) {
    const id = (await model.countDocuments()) + 1;
    await model.create({ description: `New Item ${id}`, ...todo, id });
    return model.find();
  }

  async function toggleCompleted(_id) {
    const todo = await model.findById(_id);
    if (!todo) return null;
    return model.findByIdAndUpdate(
      _id,
      { $set: { completed: !todo.completed } },
      { returnDocument: "after" },
    );
  }

  async function update(todo) {
    const prev = await model.findById(todo._id);
    if (!prev) return null;
    await model.findByIdAndUpdate(
      todo._id,
      { $set: { title: todo.title, description: todo.description, completed: todo.completed } },
      { returnDocument: "after" }
    );
    return model.find();
  }


  return { getAll, getById, getCompleted, remove, add,
      toggleCompleted, update
    };
}
