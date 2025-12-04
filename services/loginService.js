const K = require("../database/KnexConnection");

const tryLogin = async ({user, pass}) => {
  const res = await K('user')
  .whereRaw(`user = '${user}' AND password = '${pass}'`)

  if (res.length === 0) {
    throw('not found!')
  }

  return res;
}

const createAcc = async ({user, pass, tel}) => {
  const alreadyExists = await K('user')
  .whereRaw(`user = '${user}'`)

  if (alreadyExists.length > 0) {
    throw('already exists!')
  }

  const res = await K('user')
  .insert({
    user,
    password: pass,
    tel
  })

  return res;
}

module.exports = { tryLogin, createAcc };
