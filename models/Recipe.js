const mongoose = require('mongoose');

const ingredientSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  quantity: { type: String, required: true, trim: true }
});

const recipeSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required'], trim: true },
  description: { type: String, trim: true },
  ingredients: { type: [ingredientSchema], default: [] },
  instructions: { type: String, required: [true, 'Instructions required'] },
  preparationTime: { type: Number, min: 0 }, // minutes
  servings: { type: Number, min: 1 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date }
});

// optional pre-save hook to set updatedAt
recipeSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Recipe', recipeSchema);
