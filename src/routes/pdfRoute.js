import express from 'express';
import * as controller from '../controllers/pdfController.js';

const router = express.Router();

router.post('/alunos/pdf', upload.single('foto', controller.relatorioTodos));
router.get('/alunos/:id/pdf', controller.relatorioPorId);

export default router;