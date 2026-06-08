import { Router } from "express"
import { Categoria } from '../models/index.js'

export const CategoriaRouteo = Router();

CategoriaRouteo.get('/', async (req, res) => {
    try {
        res.json(await Categoria.findAll());
    }
    catch (e) { res.status(500).json({ error: e.message }); }
});

CategoriaRouteo.get('/:id', async (req, res) => {
    try { 
        res.json(await Categoria.findByPk(req.params.id)); 
    } 
    catch (e) { res.status(500).json({ error: e.message }); }
});

CategoriaRouteo.post('/', async (req, res) => {
    try { 
        res.status(201).json(await Categoria.create(req.body)); 
    } 
    catch (e) { res.status(500).json({ error: e.message }); }
});

CategoriaRouteo.put('/:id', async (req, res) => {
    try { 
        await Categoria.update(req.body, { where: { id: req.params.id } });
        res.json({ message: 'Actualizado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

CategoriaRouteo.delete('/:id', async (req, res) => {
    try { 
        await Categoria.destroy({ where: { id: req.params.id } });
        res.json({ message: 'Eliminado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});