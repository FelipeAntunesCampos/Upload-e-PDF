import alunoModel from '../models/alunoModel.js';
import { gerarPdfTodos, gerarPdfAluno } from '../utils/pdfHelper.js';

export const relatorioPorId = async (req, res) => {
  try {
    const { id } = req.params;

    if (isNaN(id)) {
      return res
        .status(400)
        .json({ error: "O ID enviado não é um número válido." });
    }

    const exemplo = await alunoModel.buscarPorId(parseInt(id));

    if (!exemplo) {
      return res.status(404).json({ error: "Registro não encontrado." });
    }

    const pdf = await gerarPdfAluno(exemplo);
    return res
    .set({
        'Content-type': 'application/pdf', 
        'Content-Disposition': `incline; filename="aluno_${id}.pdf"`,
    }).send(pdf);
    res.json({ data: exemplo });
  } catch (error) {
    console.error("Erro ao gerar PDF:", error);
    res.status(500).json({ error: "Erro ao gerar relatório de PDF" });
  }
};

export const relatorioTodos = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isNaN(id)) {
      return res.status(400).json({ message: "O id não é um número váldo!" });
    }

    const exemplo = await alunoModel.buscarPorId(parseInt(id))
    
    if(!exemplo){
      return res.status(404).json({ error: "Registro não encontrado!"})
    };

    res.json(registros);
  } catch (error) {
    console.error("Erro ao buscar:", error);
    res.status(500).json({ error: "Erro ao buscar registros." });
  }
};
