import "dotenv/config";

import express from "express";
import path from "path";

import { authMiddleware } from "./middleware/auth.middleware";
import { deletePostController } from "./controllers/post.controller";

import authRoutes from "./routes/auth.routes";
import userRoutes from "./routes/user.routes";
import bodyprogressRoutes from "./routes/bodyprogress.routes";
import followRoutes from "./routes/follow.routes";

import postRoutes from "./routes/post.routes";
import likeRoutes from "./routes/like.routes";
import commentRoutes from "./routes/comment.routes";

import exerciseRoutes from "./routes/exercise.routes";
import workoutTemplateRoutes from "./routes/workoutTemplate.routes";
import workoutTemplateDetailRoutes from "./routes/workoutTemplateDetail.routes";
import savedtemplateRoutes from "./routes/savedtemplate.routes";
import activityHistoryRoutes from "./routes/activityHistory.routes";

import notificationRoutes from "./routes/notification.routes";

import { clubRoutes } from  "./routes/club.routes";
import clubMemberRoutes from "./routes/clubMember.routes";
import clubActivityRoutes from "./routes/clubEvent.routes";

import messageRoutes from "./routes/message.routes";
import chatroomRoutes from "./routes/chatroom.routes";

import reportRoutes from "./routes/report.routes";

import typesRoutes from "./routes/types.routes";
import aiRoutes from "./routes/ai.routes";

const app = express();

app.use(express.json());

app.use("/uploads",
    express.static(path.join(process.cwd(), "uploads"))
);

app.use("/api/auth", 
    authRoutes
);

app.use(
    "/api/users",
    authMiddleware,
    userRoutes
);

app.use(
    "/api/bodyprogress",
    authMiddleware,
    bodyprogressRoutes
);

//------------------------------------------------------------------------------

app.use(
    "/api/follow",
    authMiddleware,
    followRoutes
);

app.use(
    "/api/posts",
    authMiddleware,
    postRoutes
);

app.delete("/api/post/:pid", authMiddleware, deletePostController);

app.use(
    "/api/likes",
    authMiddleware,
    likeRoutes
);

app.use(
    "/api/comments",
    authMiddleware,
    commentRoutes
);

app.use(
    "/api/report",
    authMiddleware,
    reportRoutes
);

//------------------------------------------------------------------------------

app.use(
    "/api/exercises",
    authMiddleware,
    exerciseRoutes
);

app.use(
    "/api/workout-templates",
    authMiddleware, 
    workoutTemplateRoutes
);

app.use(
  "/api/workout-template-details",
  authMiddleware,
  workoutTemplateDetailRoutes
);

app.use(
    "/api/savedtemplate",
    authMiddleware,
    savedtemplateRoutes
);

app.use("/api/activity-history", 
    authMiddleware,
    activityHistoryRoutes
);

//------------------------------------------------------------------------------

app.use(
    "/api/clubs", 
    authMiddleware,
    clubRoutes
);

app.use(
    "/api/ClubMember",
    authMiddleware,
    clubMemberRoutes
);

app.use(
    "/api/clubevent",
    authMiddleware,
    clubActivityRoutes
);

//------------------------------------------------------------------------------

app.use(
    "/api/notification",
    authMiddleware,
    notificationRoutes
);

app.use(
    "/api/message",
    authMiddleware,
    messageRoutes
);

app.use(
    "/api/chatroom",
    authMiddleware,
    chatroomRoutes
);

//------------------------------------------------------------------------------

app.use("/api/types", typesRoutes);

app.use("/api/ai", authMiddleware, aiRoutes);

export default app;
