import { FastifyPluginAsync } from 'fastify';

declare module 'fastify' {
  interface FastifyRequest {
    user?: {
      userId: number;
      email: string;
      role: 'ADMIN' | 'USER';
    };
  }
}

const decorateUser: FastifyPluginAsync = async (fastify) => {
  fastify.decorateRequest('user', null);
};

export default decorateUser;
