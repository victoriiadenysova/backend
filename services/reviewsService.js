const Review = require('../models/Review');

async function findAllPaginated(page, limit) {
  const offset = (page - 1) * limit;

  const { rows, count } = await Review.findAndCountAll({
    order: [['created_at', 'DESC']],
    limit,
    offset,
  });

  return {
    data: rows,
    total: count,
    page,
    perPage: limit,
    totalPages: Math.ceil(count / limit),
  };
}

async function create(data) {
  const { author, text } = data;
  const row = await Review.create({ author, text });
  return row;
}

module.exports = {
  findAllPaginated,
  create,
};
