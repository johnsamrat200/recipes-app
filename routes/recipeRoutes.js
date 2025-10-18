const express = require('express');
const router = express.Router();
const asyncHandler = require('../middlewares/asyncHandler');
const {
  createRecipe,
  getAllRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe
} = require('../controllers/recipeController');
const { body } = require('express-validator');

// Validation for create and update
const recipeValidation = [
  body('title').optional().isString().notEmpty().withMessage('Title is required'),
  body('instructions').optional().isString().notEmpty().withMessage('Instructions required'),
  body('ingredients').optional().isArray().withMessage('Ingredients must be an array'),
];

// Routes
router.post('/', recipeValidation, asyncHandler(createRecipe));
router.get('/', asyncHandler(getAllRecipes));
router.get('/:id', asyncHandler(getRecipeById));
router.put('/:id', recipeValidation, asyncHandler(updateRecipe));
router.delete('/:id', asyncHandler(deleteRecipe));

module.exports = router;
