import { Router } from 'express';
import { createContact, getContacts } from './contact.controller.js';

const router = Router();

router.route('/')
  .post(createContact)
  .get(getContacts);

export default router;