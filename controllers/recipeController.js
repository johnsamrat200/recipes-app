const Recipe = require('../models/Recipe');
const isValidObjectId = require('../utils/validateObjectId');

// Create Recipe
exports.createRecipe = async (req, res) => {
  const { title, description, ingredients, instructions, preparationTime, servings } = req.body;

  const recipe = new Recipe({
    title,
    description,
    ingredients,
    instructions,
    preparationTime,
    servings
  });

  const saved = await recipe.save();
  res.status(201).json({ message: 'Recipe created', data: saved });
};

// Get all recipes (with basic pagination)
exports.getAllRecipes = async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page || '1'));
  const limit = Math.max(1, Math.min(100, parseInt(req.query.limit || '10')));
  const skip = (page - 1) * limit;

  const [total, recipes] = await Promise.all([
    Recipe.countDocuments({}),
    Recipe.find({}).sort({ createdAt: -1 }).skip(skip).limit(limit)
  ]);

  res.json({
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
    data: recipes
  });
};

// Get one by id
exports.getRecipeById = async (req, res) => {
  const id = req.params.id;
  if (!isValidObjectId(id)) {
    res.status(400);
    throw new Error('Invalid recipe id');
  }

  const recipe = await Recipe.findById(id);
  if (!recipe) {
    res.status(404);
    throw new Error('Recipe not found');
  }
  res.json({ data: recipe });
};

// Update recipe by id
exports.updateRecipe = async (req, res) => {
  const id = req.params.id;
  if (!isValidObjectId(id)) {
    res.status(400);
    throw new Error('Invalid recipe id');
  }

  const updates = req.body;
  updates.updatedAt = Date.now();

  const updated = await Recipe.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true
  });

  if (!updated) {
    res.status(404);
    throw new Error('Recipe not found');
  }

  res.json({ message: 'Recipe updated', data: updated });
};

// Delete recipe by id
exports.deleteRecipe = async (req, res) => {
  const id = req.params.id;
  if (!isValidObjectId(id)) {
    res.status(400);
    throw new Error('Invalid recipe id');
  }

  const deleted = await Recipe.findByIdAndDelete(id);
  if (!deleted) {
    res.status(404);
    throw new Error('Recipe not found');
  }

  res.json({ message: 'Recipe deleted', data: deleted });
};
