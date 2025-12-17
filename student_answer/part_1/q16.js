const q16 = `
WITH TotalPokemon AS (
    SELECT COUNT(DISTINCT pokemon_id) as total_count FROM pokemon
),
AbilityCounts AS (
    SELECT
        a.ability_id,
        a.name as ability_name,
        COUNT(pa.pokemon_id) as pokemon_count,
        SUM(CASE WHEN pa.is_hidden = 1 THEN 1 ELSE 0 END) as hidden_count
    FROM ability a
    LEFT JOIN pokemon_ability pa ON a.ability_id = pa.ability_id
    GROUP BY a.ability_id, a.name
),
MaxAbilityCount AS (
    SELECT MAX(pokemon_count) as max_count FROM AbilityCounts
),
AbilityTypeCounts AS (
    SELECT
        a.ability_id,
        t.name as type_name,
        COUNT(pa.pokemon_id) as type_count,
        ROW_NUMBER() OVER (PARTITION BY a.ability_id ORDER BY COUNT(pa.pokemon_id) DESC, t.name ASC) as rn
    FROM ability a
    JOIN pokemon_ability pa ON a.ability_id = pa.ability_id
    JOIN pokemon_type pt ON pa.pokemon_id = pt.pokemon_id
    JOIN type t ON pt.type_id = t.type_id
    GROUP BY a.ability_id, t.type_id, t.name
)
SELECT
    ac.ability_name AS "Talent",
    ac.pokemon_count AS "Nombre possédant le talent",
    atc.type_name AS "Type possédant le plus le talent",
    
    -- Formatage pour "Pourcentage possession"
    CASE 
        WHEN ROUND(CAST(ac.pokemon_count AS FLOAT) * 100 / tp.total_count, 2) = 0 THEN '0%'
        ELSE ROUND(CAST(ac.pokemon_count AS FLOAT) * 100 / tp.total_count, 2) || '%' 
    END AS "Pourcentage possession",

    -- Formatage pour "Pourcentage possession cachée"
    CASE 
        WHEN ROUND(CAST(ac.hidden_count AS FLOAT) * 100 / ac.pokemon_count, 2) = 0 THEN '0%'
        ELSE ROUND(CAST(ac.hidden_count AS FLOAT) * 100 / ac.pokemon_count, 2) || '%'
    END AS "Pourcentage possession cachée",

    -- Formatage pour "Pourcentage par rapport au talent le plus possédé"
    CASE
        WHEN ROUND(CAST(ac.pokemon_count AS FLOAT) * 100 / mac.max_count, 2) = 0 THEN '0%'
        ELSE ROUND(CAST(ac.pokemon_count AS FLOAT) * 100 / mac.max_count, 2) || '%'
    END AS "Pourcentage par rapport au talent le plus possédé"

FROM AbilityCounts ac
CROSS JOIN TotalPokemon tp
CROSS JOIN MaxAbilityCount mac
LEFT JOIN AbilityTypeCounts atc ON ac.ability_id = atc.ability_id AND atc.rn = 1
WHERE ac.pokemon_count > 0
ORDER BY ac.ability_name;
`;

module.exports = q16;
