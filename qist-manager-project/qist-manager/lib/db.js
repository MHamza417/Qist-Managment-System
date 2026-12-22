import { MongoClient, ObjectId } from 'mongodb';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

let client, database, schemaReady;
let localDb;

function localPath() {
  const root = path.dirname(fileURLToPath(import.meta.url));
  return path.join(path.dirname(root), 'data', 'qist-manager.json');
}

function readLocal() {
  if (localDb) return localDb;
  const file = localPath();
  if (fs.existsSync(file)) {
    localDb = JSON.parse(fs.readFileSync(file, 'utf8'));
  } else {
    localDb = { products: [], sales: [], settings: [], counters: [] };
  }
  return localDb;
}

function writeLocal() {
  const file = localPath();
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(localDb, null, 2));
}

function matches(value, condition) {
  if (condition && typeof condition === 'object' && !(condition instanceof Date)) {
    if ('$gt' in condition) return Number(value) > Number(condition.$gt);
    if ('$ne' in condition) return String(value) !== String(condition.$ne);
  }
  if (condition === null) return value == null;
  if (value == null) return false;
  if (typeof condition === 'object' && condition._bsontype) return String(value) === String(condition);
  return String(value) === String(condition);
}

function matchDoc(doc, filter) {
  if (!filter) return true;
  for (const [key, condition] of Object.entries(filter)) {
    if (key === '_id') {
      if (!matches(doc._id, condition)) return false;
    } else if (key === 'qty') {
      if (!matches(doc.qty, condition)) return false;
    } else if (key === 'key') {
      if (!matches(doc.key, condition)) return false;
    } else if (key === 'installments') {
      if (condition.$elemMatch) {
        if (!Array.isArray(doc.installments) || !doc.installments.some(item =>
          Object.entries(condition.$elemMatch).every(([k, v]) => matches(item[k], v))
        )) return false;
      }
    } else if (!matches(doc[key], condition)) return false;
  }
  return true;
}

function clone(value) {
  return value == null ? value : JSON.parse(JSON.stringify(value));
}

function applyUpdate(doc, update, arrayFilters) {
  if (update.$inc) {
    for (const [key, amount] of Object.entries(update.$inc)) doc[key] = Number(doc[key] || 0) + Number(amount);
  }
  if (update.$set) {
    for (const [key, value] of Object.entries(update.$set)) {
      if (key.includes('[i].')) {
        const field = key.split('[i].')[1];
        for (const item of doc.installments || []) {
          if ((arrayFilters || []).some(filter =>
            Object.entries(filter).every(([k, v]) => {
              if (!k.startsWith('i.')) return true;
              const fieldName = k.slice(2);
              return matches(item[fieldName], v);
            })
          )) item[field] = value;
        }
      } else {
        doc[key] = clone(value);
      }
    }
  }
}

function localCollection(name) {
  const rows = readLocal()[name] || (readLocal()[name] = []);
  return {
    createIndex: async () => true,
    find: (filter = {}) => {
      let result = rows.filter(row => matchDoc(row, filter));
      return {
        sort: (sortFilter = {}) => {
          const [field, direction] = Object.entries(sortFilter)[0] || ['created_at', -1];
          result = [...result].sort((a, b) => {
            const av = a[field] == null ? '' : String(a[field]);
            const bv = b[field] == null ? '' : String(b[field]);
            const cmp = av < bv ? -1 : av > bv ? 1 : 0;
            return direction < 0 ? -cmp : cmp;
          });
          return { toArray: async () => clone(result) };
        },
        toArray: async () => clone(result)
      };
    },
    findOne: async (filter = {}, options = {}) => {
      const row = rows.find(item => matchDoc(item, filter));
      if (!row) return null;
      const copy = clone(row);
      if (options.projection) {
        for (const key of Object.keys(copy)) {
          if (!(key in options.projection) && key !== '_id') delete copy[key];
        }
      }
      return copy;
    },
    findOneAndUpdate: async (filter, update, options = {}) => {
      let row = rows.find(item => matchDoc(item, filter));
      if (!row && options.upsert) {
        row = { _id: new ObjectId(), ...filter };
        rows.push(row);
      }
      if (!row) return null;
      applyUpdate(row, update);
      writeLocal();
      return clone(row);
    },
    insertOne: async doc => {
      const copy = clone(doc);
      copy._id = copy._id || new ObjectId();
      rows.push(copy);
      writeLocal();
      return { insertedId: copy._id };
    },
    updateOne: async (filter, update, options = {}) => {
      let row = rows.find(item => matchDoc(item, filter));
      if (!row && options.upsert) {
        row = { _id: new ObjectId() };
        rows.push(row);
      }
      if (!row) return { matchedCount: 0, modifiedCount: 0 };
      applyUpdate(row, update, options.arrayFilters);
      writeLocal();
      return { matchedCount: 1, modifiedCount: 1 };
    },
    deleteOne: async filter => {
      const index = rows.findIndex(item => matchDoc(item, filter));
      if (index < 0) return { deletedCount: 0 };
      rows.splice(index, 1);
      writeLocal();
      return { deletedCount: 1 };
    }
  };
}

const localDatabase = { collection: name => localCollection(name) };

export function db() {
  if (database) return database;
  if (process.env.QIST_LOCAL_MODE === '1') return localDatabase;
  throw new Error('MONGODB_URI set nahi hai');
}

export function mongoId(value) {
  return ObjectId.isValid(String(value)) ? new ObjectId(String(value)) : null;
}

export function ready() {
  if (!schemaReady) {
    schemaReady = (async () => {
      if (process.env.QIST_LOCAL_MODE === '1') {
        readLocal();
        database = localDatabase;
        return;
      }
      const uri = process.env.MONGODB_URI;
      if (!uri) throw new Error('MONGODB_URI set nahi hai (MongoDB Atlas ya local URI dein)');
      client = client || new MongoClient(uri);
      await client.connect();
      database = client.db(process.env.MONGODB_DB || 'qist_manager');
      await Promise.all([
        database.collection('products').createIndex({ name: 1 }),
        database.collection('sales').createIndex({ serial: 1 }, { unique: true }),
        database.collection('settings').createIndex({ key: 1 }, { unique: true })
      ]);
    })().catch(e => { schemaReady = null; throw e; });
  }
  return schemaReady;
}

export async function getSetting(key, def) {
  await ready();
  const row = await database.collection('settings').findOne({ key });
  return row ? row.value : def;
}

export async function setSetting(key, value) {
  await ready();
  await database.collection('settings').updateOne(
    { key },
    { $set: { key, value: String(value) } },
    { upsert: true }
  );
}
