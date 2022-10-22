import {app, server} from '../app';
import mongoose from 'mongoose';
import request from 'supertest';
import * as jwt from 'jsonwebtoken';
import {config} from "../core/config";

export const closeAll = async (): Promise<void> => {
  await mongoose.disconnect();
  await server.close();
};

export const createAgent = () => request.agent(app);

export const createLoggedAgent = ({userId, username}: {userId: string, username: string}) => {
  const agent = request.agent(app);
  const token = jwt.sign(
      {_id: userId, username},
      config.jwtSecret,
  );
  agent.set('Authorization', `Bearer ${token}`)
  return agent;
};

export const createAgentWithApiKey = () => {
  const agent = request.agent(app);
  agent.set('x-api-key', config.apiKey)
  return agent;
};
