import express from 'express';
import * as controller from '../controllers/movieController.js';

const router = express.Router();

router.post('/filme', controller.create);
router.get('/filmes', controller.getAll);
router.get('/filmes/:id', controller.getById);
router.put('/filmes/:id', controller.update);
router.delete('/filmes/:id', controller.remove);
router.get("/filmes", controller.getFiltered);

export default router;
