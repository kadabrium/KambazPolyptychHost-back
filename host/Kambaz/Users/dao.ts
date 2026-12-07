import { v4 as uuidv4 } from "uuid";
import model from "./model";

export default function UsersDao() {
  const listAllUsers = () => model.find();

  const findUserById = (userId) => model.findById(userId);

  const findUserByUsername = (username) =>
    model.findOne({ username: username });

  const findUserByCredentials = (username, password) =>
    model.findOne({ username, password });

  const updateUser = (userId, user) =>
    model.updateOne({ _id: userId }, { $set: user });

  const createUser = (user) => {
    const newUser = { ...user, _id: uuidv4() };
    return model.create(newUser);
  };

  const findUsersByRole = (role) => model.find({ role });

  const findUsersByPartialName = (partialName) => {
    const regex = new RegExp(partialName, "i");
    return model.find({
      $or: [
        { firstName: { $regex: regex } },
        { lastName: { $regex: regex } },
      ],
    });
  };

  const deleteUser = (userId) => model.findByIdAndDelete(userId);
  

  return {
    createUser, listAllUsers, findUserById,
    findUserByUsername, findUserByCredentials, updateUser, deleteUser,
    findUsersByRole, findUsersByPartialName
  };
}
