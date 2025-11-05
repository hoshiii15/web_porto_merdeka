const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true,
        default: 'Professional expertise in this technology'
    },
    level: {
        type: Number,
        required: false,
        min: 0,
        max: 100,
        default: 0
    },
    link: {
        type: String,
        required: false,
        default: ''
    },
    order: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Skill', skillSchema);
