import model from "./model";

export default function EnrollmentsDao() {

  const findEnrollmentsForCourse = (courseId: string) => {
    return model.find({ course: courseId });
  };

  function enrollUserInCourse(userId: string, courseId: string) {
    return model.create({
      user: userId,
      course: courseId,
      _id: `${userId}-${courseId}`,
    });
  }

  function unenrollFromCourse(userId: string, courseId: string) {
    return model.deleteOne({ user: userId, course: courseId });
  }

  async function findCoursesForUser(userId) {
    const enrollments = await model.find({ user: userId }).populate("course");
    return enrollments.map((enrollment) => enrollment.course);
  }

  async function unenrollAllUsersFromCourse(courseId) {
    return model.deleteMany({ course: courseId });
  }

  async function findUsersForCourse(courseId) {
    const enrollments = await model.find({ course: courseId }).populate("user");
    return enrollments.map((enrollment) => enrollment.user);
  }

  return {enrollUserInCourse, unenrollFromCourse, findEnrollmentsForCourse,
    findCoursesForUser, findUsersForCourse,
    unenrollAllUsersFromCourse
  };

}
