import { Router } from "express"
import { usuarioAdmin } from '../models/index.js'

export const usuarioAdminRuteo = Router();

usuarioAdminRuteo.get('/', async (req, res) => {
    try {
        res.json(await usuarioAdmin.findAll());
    }
    catch (e) { res.status(500).json({ error: e.message }); }
});

usuarioAdminRuteo.get('/:id', async (req, res) => {
    try { 
        res.json(await usuarioAdmin.findByPk(req.params.id)); 
    } 
    catch (e) { res.status(500).json({ error: e.message }); }
});

usuarioAdminRuteo.post('/', async (req, res) => {
    try { 
        res.status(201).json(await usuarioAdmin.create(req.body)); 
    } 
    catch (e) { res.status(500).json({ error: e.message }); }
});

usuarioAdminRuteo.put('/:id', async (req, res) => {
    try { 
        await usuarioAdmin.update(req.body, { where: { id: req.params.id } });
        res.json({ message: 'Actualizado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

usuarioAdminRuteo.delete('/:id', async (req, res) => {
    try { 
        await usuarioAdmin.destroy({ where: { id: req.params.id } });
        res.json({ message: 'Eliminado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});