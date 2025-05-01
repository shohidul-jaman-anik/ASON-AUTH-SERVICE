import express from 'express';
import { authRoutes } from '../modules/auth/auth.route.js';
import { llamaAiRoutes } from '../modules/groq/groq.route.js';
import { socialLoginRotes } from '../modules/social-login/social-login.route.js';

const router = express.Router();

const moduleRoutes = [

  {
    path: '/auth',
    route: authRoutes,
  },
  {
    path: '/groq',
    route: llamaAiRoutes,
  },
  {
    path: '/auth-social',
    route: socialLoginRotes,
  },
];

moduleRoutes.forEach(route => router.use(route.path, route.route));

export default router;
