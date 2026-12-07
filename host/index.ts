import "dotenv/config";
import express, {type Express, type Request} from "express";
import Hello from "./Hello";
import Lab5 from "./Lab5/index";
import cors from "cors";
import mongoose from "mongoose";
import UserRoutes from "./Kambaz/Users/routes";
import CourseRoutes from "./Kambaz/Courses/routes";
import ModuleRoutes from "./Kambaz/Modules/routes";
import session from "express-session";
import AssignmentRoutes from "./Kambaz/Assignments/routes";
import EnrollmentRoutes from "./Kambaz/Enrollments/routes";
import MongoTodoListRoute from "./Lab6/MongoTodoList/route";
import { createDatabase, PolyptychRouter, type PolyptychHostAuth } from 'polyptych_backend';

const app: Express = express();

// Frontends allowed to call this server with cookies. CLIENT_URL may list
// several, comma-separated (e.g. the Vercel production URL and a branch URL).
// CORS compares each to the browser's Origin header exactly, and an Origin
// never ends in "/", so trailing slashes are stripped.
const CLIENT_URLS = (process.env.CLIENT_URL || "http://localhost:3000")
  .split(",")
  .map((url) => url.trim().replace(/\/+$/, ""))
  .filter(Boolean);
app.use(cors({
  credentials: true,
  origin: CLIENT_URLS,
}));

const DATABASE =
  process.env.DATABASE_CONNECTION_STRING ||
  "mongodb://127.0.0.1:27017/kambaz";
await mongoose.connect(DATABASE);

const sessionOptions = {
  secret: process.env.SESSION_SECRET || "kambaz",
  resave: false,
  saveUninitialized: false,
  proxy: undefined,
  cookie: undefined
};
if (process.env.SERVER_ENV !== "development") {
  sessionOptions.proxy = true;
  sessionOptions.cookie = {
    sameSite: "none",
    secure: true,
  };
}
app.use(session(sessionOptions));
app.use(express.json());
Hello(app);
Lab5(app);
MongoTodoListRoute(app);
// paths declared in routes become accessible after registering here 
UserRoutes(app);
CourseRoutes(app);
ModuleRoutes(app);
AssignmentRoutes(app);
EnrollmentRoutes(app);

// Share the Atlas connection while keeping Polyptych's existing collections in
// their own database. No second connection string or login system is needed.
const polyptychDatabase = createDatabase(mongoose.connection.useDb(
  process.env.POLYPTYCH_DATABASE_NAME || 'polyptych', { useCache: true },
));
await polyptychDatabase.ensureIndexes();

type HostUser = { _id: string; role?: string };
function sessionUser(req: Request): HostUser | undefined {
  return (req.session as typeof req.session & { currentUser?: HostUser }).currentUser;
}
const polyptychAuth: PolyptychHostAuth = {
  getUserId: (req) => sessionUser(req)?._id ?? null,
  // Initial host demo policy; page-specific publishing rules stay in the host.
  canPublishPreset: (req, _pageId) => ['FACULTY', 'ADMIN'].includes(sessionUser(req)?.role ?? ''),
};
const runnerUrl = process.env.RUNNER_URL;
const runnerSecret = process.env.RUNNER_SECRET;
if (runnerUrl && !runnerSecret) throw new Error('RUNNER_URL is set but RUNNER_SECRET is not');
app.use('/api/polyptych', PolyptychRouter({
  database: polyptychDatabase,
  auth: polyptychAuth,
  runner: runnerUrl ? { url: runnerUrl, secret: runnerSecret! } : undefined,
}));

const PORT = Number(process.env.PORT || 4000);
app.listen(PORT, () => {
  console.log(`Kambaz host API: http://localhost:${PORT}`);
});
