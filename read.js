require("dotenv").config();

const { MongoClient } = require("mongodb");

const uri = process.env.MONGODB_URI;

const client = new MongoClient(uri);

async function main() {
  try {
    await client.connect();

    const db = client.db("Pruebas");
    const coleccion = db.collection("Usuarios");

    const usuarios = await coleccion.find().toArray();

    console.log("📋 Usuarios:");
    console.log(usuarios);

  } catch (error) {
    console.error("❌ Error:", error);
  } finally {
    await client.close();
  }
}

main();