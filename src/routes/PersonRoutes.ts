import { Router } from 'express';
import { getAllPeople, createPerson } from '../controllers/PersonController';

const router = Router();

router.get('/', getAllPeople);
router.post('/', createPerson);

export default router;