-- ==========================================
-- CONSULTA 1
-- Obtener los pedidos realizados en los últimos 7 días
-- ==========================================

SELECT *
FROM Pedidos
WHERE fecha_pedido >= NOW() - INTERVAL '7 days';

-- ==========================================
-- CONSULTA 2
-- Obtener los pedidos realizados en los últimos 30 días
-- ==========================================

SELECT *
FROM Pedidos
WHERE fecha_pedido >= NOW() - INTERVAL '30 days';

-- ==========================================
-- CONSULTA 3
-- Obtener los pedidos realizados hoy
-- ==========================================

SELECT *
FROM Pedidos
WHERE fecha_pedido = CURRENT_DATE;

-- ==========================================
-- CONSULTA 4
-- Obtener pedidos entre dos fechas
-- ==========================================

SELECT *
FROM Pedidos
WHERE fecha_pedido BETWEEN '2026-06-10' AND '2026-06-18';

-- ==========================================
-- CONSULTA 5
-- Obtener los pedidos realizados durante el último año
-- ==========================================

SELECT *
FROM Pedidos
WHERE fecha_pedido >= CURRENT_DATE - INTERVAL '1 year';

-- ==========================================
-- CONSULTA 6
-- Obtener pedidos entre hoy y los próximos 30 días
-- ==========================================

SELECT *
FROM Pedidos
WHERE fecha_pedido BETWEEN CURRENT_DATE
AND CURRENT_DATE + INTERVAL '30 days';