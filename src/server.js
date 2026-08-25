import express from 'express';
import {prisma} from '.lib/prisma.ts';
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(cors());

app.post('/medicos', async (req, res) => {
  try {
    const { nome, crm } = req.body;
    const medico = await prisma.medico.create({
      data: { nome, crm }
    });
    return res.status(201).json(medico);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

app.get('/medicos', async (req, res) => {
  try {
    const medicos = await prisma.medico.findMany({
      include: {
        especialidades: {
          include: {
            especialidade: true
          }
        }
      }
    });
    return res.json(medicos);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

app.post('/especialidades', async (req, res) => {
  try {
    const { nome, descricao } = req.body;
    const especialidade = await prisma.especialidade.create({
      data: { nome, descricao }
    });
    return res.status(201).json(especialidade);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

app.post('/medicos/vincular', async (req, res) => {
  try {
    const { medicoId, especialidadeId } = req.body;
    const vinculo = await prisma.medicoEspecialidade.create({
      data: {
        medicoId: Number(medicoId),
        especialidadeId: Number(especialidadeId)
      }
    });
    return res.status(201).json(vinculo);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

app.get('/medicos/:id/especialidades', async (req, res) => {
  try {
    const { id } = req.params;
    const medico = await prisma.medico.findUnique({
      where: { id: Number(id) },
      include: {
        especialidades: {
          include: {
            especialidade: true
          }
        }
      }
    });
    if (!medico) {
      return res.status(404).json({ error: 'Médico não encontrado' });
    }
    return res.json(medico.especialidades.map(e => e.especialidade));
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

app.put('/medicos', async (req, res) => {
  try {
    const { id, nome, crm } = req.body;
    const medico = await prisma.medico.update({
      where: { id: Number(id) },
      data: { nome, crm }
    });
    return res.json(medico);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

app.put('/especialidades', async (req, res) => {
  try {
    const { id, nome, descricao } = req.body;
    const especialidade = await prisma.especialidade.update({
      where: { id: Number(id) },
      data: { nome, descricao }
    });
    return res.json(especialidade);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

app.delete('/medicos/:id/especialidades/:especialidadeId', async (req, res) => {
  try {
    const { id, especialidadeId } = req.params;
    await prisma.medicoEspecialidade.deleteMany({
      where: {
        medicoId: Number(id),
        especialidadeId: Number(especialidadeId)
      }
    });
    return res.json({ message: 'Especialidade desvinculada com sucesso' });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

app.delete('/medicos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.medico.delete({
      where: { id: Number(id) }
    });
    return res.json({ message: 'Médico removido com sucesso' });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
console.log('Servidor MediConnect rodando na porta ${PORT}');
});