// SelectModel
export const likePostSelect = { userId: true, postId: true } as const;
// datatypeModel
export type CreateLikeArgs = [userId: string, postId: string];
// RequiredModel
export type RequiredLikeFields = { userId: string; postId: string };
