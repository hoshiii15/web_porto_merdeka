const express = require('express');
const router = express.Router();
const Statistics = require('../models/Statistics');

// GET statistics
router.get('/', async (req, res) => {
    try {
        let stats = await Statistics.findOne();
        if (!stats) {
            // Create default statistics if none exist
            stats = new Statistics({});
            await stats.save();
        }
        res.json(stats);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// PUT update all statistics items
router.put('/', async (req, res) => {
    try {
        let stats = await Statistics.findOne();
        if (!stats) {
            stats = new Statistics(req.body);
        } else {
            Object.assign(stats, req.body);
        }
        await stats.save();
        res.json(stats);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// POST create new statistic item
router.post('/item', async (req, res) => {
    try {
        let stats = await Statistics.findOne();
        if (!stats) {
            stats = new Statistics({});
        }

        const newItem = {
            label: req.body.label,
            value: req.body.value,
            order: req.body.order || stats.items.length,
            color: req.body.color || 'primary'
        };

        stats.items.push(newItem);
        await stats.save();
        res.json(stats);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// PUT update specific statistic item
router.put('/item/:id', async (req, res) => {
    try {
        const stats = await Statistics.findOne();
        if (!stats) {
            return res.status(404).json({ message: 'Statistics not found' });
        }

        const item = stats.items.id(req.params.id);
        if (!item) {
            return res.status(404).json({ message: 'Statistic item not found' });
        }

        if (req.body.label !== undefined) item.label = req.body.label;
        if (req.body.value !== undefined) item.value = req.body.value;
        if (req.body.order !== undefined) item.order = req.body.order;
        if (req.body.color !== undefined) item.color = req.body.color;

        await stats.save();
        res.json(stats);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE specific statistic item
router.delete('/item/:id', async (req, res) => {
    try {
        const stats = await Statistics.findOne();
        if (!stats) {
            return res.status(404).json({ message: 'Statistics not found' });
        }

        stats.items.pull(req.params.id);
        await stats.save();
        res.json(stats);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
