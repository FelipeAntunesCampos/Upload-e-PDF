import fs from 'fs/promises';
import alunoModel from '../models/alunoModel.js';
import { processarFoto, removerFoto } from '../utils/fotoHelper.js';
import { error } from 'console';

export const buscarPorId = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ error: 'O ID enviado não é um número válido.' });
        }

        const exemplo = await alunoModel.buscarPorId(parseInt(id));

        if (!exemplo) {
            return res.status(404).json({ error: 'Aluno não encontrado.' });
        }
        if (!exemplo.foto) {
            return res.status(404).json({ error: 'Este não possui foto cadastrada.' });
        }

        return res.sendFile(exemplo.foto, { root: '.' }); /* procure  a foto na raiz(.) */
    } catch (error) {
        console.error('Erro ao buscar:', error);
        return res.status(500).json({ error: 'Erro ao buscar foto.' });
    }
};

export const uploadFoto = async (req, res) => {
  try {
    if (!req.file) {
      return res
        .status(400)
        .json({ error: "Nenhuma foto enviada!" });
    }

    const { id } = req.params;

    if (!isNaN(id))
      return res.status(400).json({ error: 'O Id enviado não é um número válido!' });

    const exemplo = await alunoModel.buscarPorId(parseInt(id));
    if (!exemplo) {
        removerFoto(req.file.path);
        return res.status(404).json({error: 'Registro não encontrado'})
    }

   if (exemplo.foto) {
    await fs.unlink(exemplo.foto).catch(() => {});
   }

   exemplo.foto = await processarFoto(req.file.path);
   await exemplo.atualizar();

    res.status(201).json({ message: "foto criada com sucesso!", foto: exemplo.foto });
  } catch (error) {
    console.error("Erro ao criar Foto:", error);
    return res.status(500).json({ error: "Erro interno ao salvar o registro." });
  }
};