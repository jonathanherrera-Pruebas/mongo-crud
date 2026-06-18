require("dotenv").config();

const { MongoClient } = require("mongodb");

const uri = process.env.MONGODB_URI;

const client = new MongoClient(uri);

async function main() {
  try {
    await client.connect();

    const db = client.db("Pruebas");
    const coleccion = db.collection("Usuarios");

    const resultado = await coleccion.updateOne(
      { nombre: "Pedro" },
      {
        $set: {
          edad: 31,
          ciudad: "Puebla",
        },
      }
    );

    console.log("✅ Documentos modificados:", resultado.modifiedCount);

  } catch (error) {
    console.error("❌ Error:", error);
  } finally {
    await client.close();
  }
}

main();