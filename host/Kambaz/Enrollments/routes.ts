import {type Express, type Request, type Response} from "express";
import EnrollmentsDao from "./dao";

// Enroll / unenroll (POST and DELETE /api/users/:uid/courses/:cid) live in
// Courses/routes.ts.
export default function EnrollmentRoutes(app: Express) {
    const dao = EnrollmentsDao();

    const routeListEnrollments = async (req: Request, res: Response) => {
        const { cid } = req.params;
        res.json(await dao.findEnrollmentsForCourse(cid as string));
    };
    app.get("/api/courses/:cid/enrollments", routeListEnrollments);

}
