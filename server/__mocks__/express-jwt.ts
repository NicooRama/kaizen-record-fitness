/* Reemplaza la validación contra Auth0 en los tests: cualquier `Authorization`
   pasa, y el header `x-test-user` permite simular a otro usuario. Igual que en
   el diario. */
export const expressjwt = jest.fn().mockImplementation(() => (req, res, next) => {
    const authorization = req.headers.authorization || req.headers.Authorization;
    if (authorization) {
        req.auth = {
            sub: req.headers['x-test-user'] || 'auth0|test-user',
            email: 'test@kaizen.local',
        };
        next();
    } else {
        const error = new Error('UnauthorizedError');
        (error as any).name = 'UnauthorizedError';
        (error as any).code = 'credentials_required';
        (error as any).status = 401;
        next(error);
    }
});
