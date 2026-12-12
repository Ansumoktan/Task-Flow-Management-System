const mongoose = require("mongoose");
const schema = mongoose.Schema;

const taskSchema = new schema({
    title: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

    completed: {
        type: Boolean,
        default: false
    },

    priority: {
        type: String,
        enum: ["low", "medium", "high"],
        default: "medium"
    },

    dueDate: {
        type: Date
    }
},
{
    timestamps: true
});

const taskModel = mongoose.model("Task", taskSchema);

module.exports = taskModel;