const q17 = `
SELECT
    t.name AS "Type",
    COUNT(m.move_id) AS "Nombre capacités",

    -- Precision 100%
    CASE
        WHEN ROUND(SUM(CASE WHEN m.accuracy = 100 THEN 1 ELSE 0 END) * 100.0 / COUNT(m.move_id), 2) = 0 THEN '0%'
        ELSE ROUND(SUM(CASE WHEN m.accuracy = 100 THEN 1 ELSE 0 END) * 100.0 / COUNT(m.move_id), 2) || '%'
    END AS "Capacité précision 100%",

    -- Physique
    CASE
        WHEN ROUND(SUM(CASE WHEN m.category = 'Physique' THEN 1 ELSE 0 END) * 100.0 / COUNT(m.move_id), 2) = 0 THEN '0%'
        ELSE ROUND(SUM(CASE WHEN m.category = 'Physique' THEN 1 ELSE 0 END) * 100.0 / COUNT(m.move_id), 2) || '%'
    END AS "Pourcentage capacité physique",

    -- Spéciale
    CASE
        WHEN ROUND(SUM(CASE WHEN m.category = 'Spéciale' THEN 1 ELSE 0 END) * 100.0 / COUNT(m.move_id), 2) = 0 THEN '0%'
        ELSE ROUND(SUM(CASE WHEN m.category = 'Spéciale' THEN 1 ELSE 0 END) * 100.0 / COUNT(m.move_id), 2) || '%'
    END AS "Pourcentage capacité spéciale",

    -- Statut
    CASE
        WHEN ROUND(SUM(CASE WHEN m.category = 'Statut' THEN 1 ELSE 0 END) * 100.0 / COUNT(m.move_id), 2) = 0 THEN '0%'
        ELSE ROUND(SUM(CASE WHEN m.category = 'Statut' THEN 1 ELSE 0 END) * 100.0 / COUNT(m.move_id), 2) || '%'
    END AS "Pourcentage capacité statut",

    -- Faible (<= 40)
    CASE
        WHEN ROUND(SUM(CASE WHEN m.power <= 40 THEN 1 ELSE 0 END) * 100.0 / COUNT(m.move_id), 2) = 0 THEN '0%'
        ELSE ROUND(SUM(CASE WHEN m.power <= 40 THEN 1 ELSE 0 END) * 100.0 / COUNT(m.move_id), 2) || '%'
    END AS "Pourcentage capacité faible",

    -- Forte (>= 100)
    CASE
        WHEN ROUND(SUM(CASE WHEN m.power >= 100 THEN 1 ELSE 0 END) * 100.0 / COUNT(m.move_id), 2) = 0 THEN '0%'
        ELSE ROUND(SUM(CASE WHEN m.power >= 100 THEN 1 ELSE 0 END) * 100.0 / COUNT(m.move_id), 2) || '%'
    END AS "Pourcentage capacité forte"

FROM type t
JOIN move m ON t.type_id = m.type_id
GROUP BY t.name
-- Correction du tri pour placer "Fée" (Fee) avant "Feu"
ORDER BY REPLACE(t.name, 'é', 'e');
`;

module.exports = q17;
