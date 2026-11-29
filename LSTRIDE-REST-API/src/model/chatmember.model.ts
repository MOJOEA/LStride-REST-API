// SelectModel
export type ChatMemberSelectFields = { chatId: boolean; uid: boolean };
// datatypeModel
export type CreateChatMemberData = { chatId: string; uid: string };
export type CreateChatMemberArgs = [chatId: string, uid: string];
// RequiredModel
export type RequiredChatMemberFields = { chatId: string; uid: string };
