const { MongoClient } = require("mongodb");

const uri =
"mongodb+srv://jonathanherrera_db_user:hNPEHmAREY6vHHVt@cluster0.l3oncuk.mongodb.net/?retryWrites=true&w=majority";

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
          ciudad: "Puebla"
        }
      }
    );

    console.log("✅ Documentos modificados:", resultado.modifiedCount);

  } catch (error) {
    console.error(error);
  } finally {
    await client.close();
  }
}

main();