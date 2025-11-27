import { readDb, writeDb } from "../../database/database.js";
import crypto from "node:crypto";

export default {
  async findAll() {
    // TODO: get ahold of the db using readDb();
    const db = await readDb()
    // TODO: return the tips from the db
    return db.tips
  },

  // async findById({id}){
  //   // TODO: get ahold of the db using readDb();
  //   const db = await readDb()
  //   // TODO: get a tip by id
  //   tip = db.tips.find((t) => t.id == id)
  //   // TODO: return the tip
  //   return tip
  // },

  async create({ title, userId }) {
    // TODO: get ahold of the db using readDb();
    let db = await readDb()
    // TODO: create a tip object containing { id: "some-random-id", title, userId }
    const tip = {
      id: crypto.randomUUID(),
      title,
      userId
    }
    // TODO: push the tip object into tips list in the database
    db.tips.push(tip)
    // TODO: write changes to database with await writeDb(db)
    await writeDb(db)
    // TODO: return the id of the created tip
    return tip.id
  },

  async update({ id, title, userId }) {
    // TODO: get ahold of the db using readDb();
    let db = await readDb()
    // TODO: find a tip in the db whose id & userId matches the incoming id & userId
    const tip = db.tips.find(tip => tip.id == id && tip.userId == userId)
    // TODO: if there is no matching tip, return false.
    if(!tip){
      return false
    }
    // TODO: otherwise, set the found tip's title to the incoming title
    // db = {
    //   ...db,
    //   tips: db.tips.map((t) => t.id == id ? {t, title} : t)
    // }
    tip.title = title
    // console.log(db)
    // TODO: write changes to database with await writeDb(db)
    await writeDb(db)
    // TODO: return true
    return true
  },

  async remove({ id, userId }) {
    // TODO: get ahold of the db using readDb();
    const db  = await readDb()
    // TODO: find the INDEX of the tip in the db whose id & userId match the incoming id & userId
    const tipIndex = db.tips.findIndex((tip) => tip.id == id && tip.userId == userId)
    // TODO: if there is no index (-1), return false.
    if(tipIndex == -1){
      return false
    }
    // TODO: otherwise, use splice to delete from db.tips the tip based on the index
    db.tips.splice(tipIndex, 1)
    // TODO: write changes to database with await writeDb(db)
    await writeDb(db)
    // TODO: return true
    return true
  },
};
