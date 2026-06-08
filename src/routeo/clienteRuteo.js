import { Router } from "express"
import { Cliente } from '../models/index.js'

export const ClienteRouteo = Router();

ClienteRouteo.get('/', async (req, res) => {
    try {
        res.json(await Cliente.findAll());
    }
    catch (e) { res.status(500).json({ error: e.message }); }
});

ClienteRouteo.get('/:id', async (req, res) => {
    try { 
        res.json(await Cliente.findByPk(req.params.id)); 
    } 
    catch (e) { res.status(500).json({ error: e.message }); }
});

ClienteRouteo.post('/', async (req, res) => {
    try { 
        res.status(201).json(await Cliente.create(req.body)); 
    } 
    catch (e) { res.status(500).json({ error: e.message }); }
});

ClienteRouteo.put('/:id', async (req, res) => {
    try { 
        await Cliente.update(req.body, { where: { id: req.params.id } });
        res.json({ message: 'Actualizado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

ClienteRouteo.delete('/:id', async (req, res) => {
    try { 
        await Cliente.destroy({ where: { id: req.params.id } });
        res.json({ message: 'Eliminado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});