const q10 = `
WITH Ranked AS (
    SELECT
        t.name as TypeName,
        t.type_id as TypeId,
        m.name as MoveName,
        m.power as Power,
        ROW_NUMBER() OVER (PARTITION BY t.type_id ORDER BY m.power DESC, m.move_id ASC) as rn_desc,
        ROW_NUMBER() OVER (PARTITION BY t.type_id ORDER BY m.power ASC, m.move_id ASC) as rn_asc
    FROM move m
    JOIN type t ON m.type_id = t.type_id
    WHERE m.power IS NOT NULL
)
SELECT
    TypeName as "Type",
    MAX(CASE WHEN rn_desc = 1 THEN MoveName END) as "Meilleure capacité",
    MAX(CASE WHEN rn_desc = 1 THEN Power END) as "Meilleure puissance",
    MAX(CASE WHEN rn_asc = 1 THEN MoveName END) as "Pire capacité",
    MAX(CASE WHEN rn_asc = 1 THEN Power END) as "Pire puissance"
FROM Ranked
GROUP BY TypeName, TypeId
ORDER BY TypeId;
`;

module.exports = q10;
