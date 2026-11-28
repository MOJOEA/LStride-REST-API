import { Response } from 'express';

export const handleFollowError = (res: Response, error: unknown, action: string) => {
  if (error instanceof Error) {
    if (action === "followUserController") {
      switch (error.message) {
        case "CANNOT_FOLLOW_SELF":
          return res.status(400).json({ message: "You cannot follow yourself" });
        case "USER_NOT_FOUND":
          return res.status(404).json({ message: "User not found" });
        case "ALREADY_FOLLOWING":
          return res.status(409).json({ message: "Already following this user" });
      }
    }

    if (action === "unfollowUserController" && error.message === "NOT_FOLLOWING") {
      console.error(error);
      return res.status(400).json({ message: "You are not following this user" });
    }
  }

  if (action === "followUserController" || action === "unfollowUserController") {
    console.error(error);
    return res.status(500).json({
      message: action === "unfollowUserController" ? "Failed to unfollow user" : "Internal server error",
    });
  }

  console.error(`Error in ${action}:`, error);
  return res.status(500).json({ message: "Internal server error" });
};
