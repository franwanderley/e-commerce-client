export type UserAuth = {
   id: string;
   role: 'user' | 'admin';
   access_token: string;
}