# MongoDB Aggregation Framework

Proyecto realizado con Node.js y MongoDB Atlas para practicar consultas avanzadas y el Aggregation Framework.

## Tecnologías utilizadas

- Node.js
- MongoDB Atlas
- MongoDB Driver
- dotenv

## Base de datos

- Base de datos: Pruebas
- Colección: Empleados

## Archivo principal

```bash
aggregation.js
```

## Ejecución

```bash
node aggregation.js
```

## Queries implementadas

### Query 1 - $match
Obtiene los empleados del departamento Ventas.

### Query 2 - $sort
Ordena los empleados por salario de mayor a menor.

### Query 3 - $project
Muestra únicamente los campos nombre y salario.

### Query 4 - $group
Cuenta el número de empleados por departamento.

### Query 5 - Pipeline completo
Filtra empleados del departamento TI, los ordena por salario y muestra únicamente nombre y salario.

## Variantes propias

### Query 6 - $gt
Obtiene los empleados con salario mayor a 14000.

### Query 7 - $avg
Calcula el promedio de salario por departamento.

### Query 8 - $max
Obtiene el salario máximo por departamento.

### Query 9 - $min
Obtiene el salario mínimo por departamento.

### Query 10 - $gte + $sum
Cuenta los empleados con salario mayor o igual a 15000.

## Operadores aprendidos

- $match
- $sort
- $project
- $group
- $gt
- $gte
- $sum
- $avg
- $max
- $min

## Resultado

Se implementaron y probaron correctamente consultas avanzadas utilizando el Aggregation Framework de MongoDB mediante Node.js y MongoDB Atlas.