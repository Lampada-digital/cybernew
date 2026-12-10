import { MongoClient, ServerApiVersion } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("Defina MONGODB_URI no .env.local");

declare global {
  // eslint-disable-next-line no-var
  var _mongoClient: MongoClient | undefined;
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

const options = { serverApi: { version: ServerApiVersion.v1, strict: true, deprecationErrors: true } };
const client = global._mongoClient ?? new MongoClient(uri, options);
if (process.env.NODE_ENV !== "production") global._mongoClient = client;

const clientPromise = global._mongoClientPromise ?? client.connect();
if (process.env.NODE_ENV !== "production") global._mongoClientPromise = clientPromise;

export default clientPromise;

export async function getDb() {
  const connected = await clientPromise;
  return connected.db(process.env.MONGODB_DB || "cyber_academy");
}
