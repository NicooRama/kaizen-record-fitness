/** El usuario que devuelve authapi al autenticarse (es el payload del JWT). */
export interface SessionUser {
    _id: string;
    username: string;
}

export interface Session {
    token: string | null;
    user: SessionUser | null;
}
