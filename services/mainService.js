const K = require("../database/KnexConnection");

const search = async ({search}) => {
  const res = await K('card')
  .whereRaw(`LOWER(name) LIKE '%${search || ""}%' OR LOWER(id) LIKE '%${search || ""}%'`)

  return {data: res, count: res.length};
}

module.exports = { search };
