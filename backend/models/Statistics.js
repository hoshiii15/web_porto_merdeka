const mongoose = require('mongoose');

const statisticItemSchema = new mongoose.Schema({
    label: {
        type: String,
        required: true
    },
    value: {
        type: String,
        required: true
    },
    order: {
        type: Number,
        default: 0
    },
    color: {
        type: String,
        default: 'primary' // primary, accent, blue, green, etc.
    }
});

const statisticsSchema = new mongoose.Schema({
    items: {
        type: [statisticItemSchema],
        default: [
            { label: 'Years Experience', value: '3+', order: 0, color: 'accent' },
            { label: 'Success Rate', value: '100%', order: 1, color: 'primary' },
            { label: 'Total Projects', value: '15+', order: 2, color: 'primary' },
            { label: 'Categories', value: '6', order: 3, color: 'accent' },
            { label: 'Support', value: '24/7', order: 4, color: 'primary' }
        ]
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Statistics', statisticsSchema);
