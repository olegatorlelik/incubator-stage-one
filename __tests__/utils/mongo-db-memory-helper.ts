import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import os from 'os';

let mongoDb: MongoMemoryServer;

const connect = async () => {
  mongoDb = await MongoMemoryServer.create();

  const uri = mongoDb.getUri();

  // The driver loads "os" with a dynamic import(), which jest can't run, so pass it explicitly
  await mongoose.connect(uri, { runtimeAdapters: { os } });
};

const disconnect = async () => {
  await mongoose.disconnect();
  await mongoDb.stop();
};

export { connect, disconnect };
