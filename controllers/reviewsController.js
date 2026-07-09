const asyncHandler = require('../middlewares/asyncHandler');
const reviewsService = require('../services/reviewsService');

const getAll = asyncHandler(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 15));

  const result = await reviewsService.findAllPaginated(page, limit);
  res.json(result);
});

const create = asyncHandler(async (req, res) => {
  const row = await reviewsService.create(req.body);
  res.status(201).json(row);
});

module.exports = {
  getAll,
  create,
};
