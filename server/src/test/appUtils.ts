import app from '../app';
export { app };
import mongoose from 'mongoose';
import request from 'supertest';
import {config} from "../core/config";

export const closeAll = async (): Promise<void> => {
  await mongoose.disconnect();
};

export const createAgent = () => request.agent(app);

/** Con el mock de `express-jwt` (`__mocks__/express-jwt.ts`) cualquier token pasa: `userId` es el `sub` de Auth0. */
export const createLoggedAgent = ({userId}: {userId: string}) => {
  const agent = request.agent(app);
  agent.set('Authorization', 'Bearer test-token');
  agent.set('x-test-user', userId);
  return agent;
};

export const createAgentWithApiKey = () => {
  const agent = request.agent(app);
  agent.set('x-api-key', config.apiKey)
  return agent;
};
