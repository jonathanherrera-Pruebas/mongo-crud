require("dotenv").config();

const { MongoClient } = require("mongodb");

const uri = process.env.MONGODB_URI;

const client = new MongoClient(uri);

async function main() {
  try {
    await client.connect();

    const db = client.db("Pruebas");
    const coleccion = db.collection("Empleados");

    // ==========================================
    // QUERY 1 - $match
    // Obtener empleados del departamento Ventas
    // ==========================================
    const q1 = await coleccion.aggregate([
      {
        $match: {
          departamento: "Ventas"
        }
      }
    ]).toArray();

    console.log("\n===== QUERY 1 - MATCH =====");
    console.log(q1);

    // ==========================================
    // QUERY 2 - $sort
    // Ordenar empleados por salario descendente
    // ==========================================
    const q2 = await coleccion.aggregate([
      {
        $sort: {
          salario: -1
        }
      }
    ]).toArray();

    console.log("\n===== QUERY 2 - SORT =====");
    console.log(q2);

    // ==========================================
    // QUERY 3 - $project
    // Mostrar únicamente nombre y salario
    // ==========================================
    const q3 = await coleccion.aggregate([
      {
        $project: {
          _id: 0,
          nombre: 1,
          salario: 1
        }
      }
    ]).toArray();

    console.log("\n===== QUERY 3 - PROJECT =====");
    console.log(q3);

    // ==========================================
    // QUERY 4 - $group
    // Contar empleados por departamento
    // ==========================================
    const q4 = await coleccion.aggregate([
      {
        $group: {
          _id: "$departamento",
          totalEmpleados: {
            $sum: 1
          }
        }
      }
    ]).toArray();

    console.log("\n===== QUERY 4 - GROUP =====");
    console.log(q4);

    // ==========================================
    // QUERY 5 - Pipeline completo
    // Obtener empleados del departamento TI,
    // ordenarlos por salario de mayor a menor
    // y mostrar solo nombre y salario
    // ==========================================
    const q5 = await coleccion.aggregate([
      {
        $match: {
          departamento: "TI"
        }
      },
      {
        $sort: {
          salario: -1
        }
      },
      {
        $project: {
          _id: 0,
          nombre: 1,
          salario: 1
        }
      }
    ]).toArray();

    console.log("\n===== QUERY 5 - PIPELINE COMPLETO =====");
    console.log(q5);

    // ==========================================
    // QUERY 6 - Variante propia
    // Obtener empleados con salario mayor a 14000
    // ==========================================
    const q6 = await coleccion.aggregate([
    {
        $match: {
        salario: {
            $gt: 14000
        }
        }
    }
    ]).toArray();

    console.log("\n===== QUERY 6 - SALARIO > 14000 =====");
    console.log(q6);


    // ==========================================
    // QUERY 7 - Variante propia
    // Calcular el promedio de salario por departamento
    // ==========================================
    const q7 = await coleccion.aggregate([
    {
        $group: {
        _id: "$departamento",
        promedioSalario: {
            $avg: "$salario"
        }
        }
    }
    ]).toArray();

    console.log("\n===== QUERY 7 - PROMEDIO SALARIO =====");
    console.log(q7);


    // ==========================================
    // QUERY 8 - Variante propia
    // Obtener el salario máximo por departamento
    // ==========================================
    const q8 = await coleccion.aggregate([
    {
        $group: {
        _id: "$departamento",
        salarioMaximo: {
            $max: "$salario"
        }
        }
    }
    ]).toArray();

    console.log("\n===== QUERY 8 - SALARIO MÁXIMO =====");
    console.log(q8);

    // ==========================================
    // QUERY 9 - Variante propia
    // Obtener el salario mínimo por departamento
    // ==========================================
    const q9 = await coleccion.aggregate([
    {
        $group: {
        _id: "$departamento",
        salarioMinimo: {
            $min: "$salario"
        }
        }
    }
    ]).toArray();

    console.log("\n===== QUERY 9 - SALARIO MÍNIMO =====");
    console.log(q9);

    // ==========================================
    // QUERY 10 - Variante propia
    // Contar empleados con salario mayor o igual a 15000
    // ==========================================
    const q10 = await coleccion.aggregate([
    {
        $match: {
        salario: {
            $gte: 15000
        }
        }
    },
    {
        $group: {
        _id: null,
        totalEmpleados: {
            $sum: 1
        }
        }
    }
    ]).toArray();

    console.log("\n===== QUERY 10 - TOTAL EMPLEADOS >= 15000 =====");
    console.log(q10);

  } catch (error) {
    console.error("❌ Error:", error);
  } finally {
    await client.close();
  }
}

main();