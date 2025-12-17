const q14 = `
WITH PokemonStats AS (
    SELECT
        t.type_id,
        t.name AS type_name,
        p.name AS pokemon_name,
        p.pokedex_number,
        bs.hp, bs.attack, bs.defense, bs.spe_attack, bs.spe_defense, bs.speed,
        (bs.hp + bs.attack + bs.defense + bs.spe_attack + bs.spe_defense + bs.speed) AS total_stats
    FROM type t
    JOIN pokemon_type pt ON t.type_id = pt.type_id
    JOIN pokemon p ON pt.pokemon_id = p.pokemon_id
    JOIN base_stat bs ON p.pokemon_id = bs.pokemon_id
),
Ranked AS (
    SELECT
        type_id,
        type_name,
        pokemon_name,
        ROW_NUMBER() OVER (PARTITION BY type_id ORDER BY hp DESC, total_stats DESC, pokedex_number ASC) as rn_hp,
        ROW_NUMBER() OVER (PARTITION BY type_id ORDER BY attack DESC, total_stats DESC, pokedex_number ASC) as rn_atk,
        ROW_NUMBER() OVER (PARTITION BY type_id ORDER BY defense DESC, total_stats DESC, pokedex_number ASC) as rn_def,
        ROW_NUMBER() OVER (PARTITION BY type_id ORDER BY spe_attack DESC, total_stats DESC, pokedex_number ASC) as rn_spa,
        ROW_NUMBER() OVER (PARTITION BY type_id ORDER BY spe_defense DESC, total_stats DESC, pokedex_number ASC) as rn_spd,
        ROW_NUMBER() OVER (PARTITION BY type_id ORDER BY speed DESC, total_stats DESC, pokedex_number ASC) as rn_spe
    FROM PokemonStats
)
SELECT
    type_name AS "Type",
    MAX(CASE WHEN rn_hp = 1 THEN pokemon_name END) AS "HP",
    MAX(CASE WHEN rn_atk = 1 THEN pokemon_name END) AS "Attaque",
    MAX(CASE WHEN rn_def = 1 THEN pokemon_name END) AS "Défense",
    MAX(CASE WHEN rn_spa = 1 THEN pokemon_name END) AS "Spé. Attaque",
    MAX(CASE WHEN rn_spd = 1 THEN pokemon_name END) AS "Spé. Défense",
    MAX(CASE WHEN rn_spe = 1 THEN pokemon_name END) AS "Vitesse"
FROM Ranked
GROUP BY type_id, type_name
ORDER BY type_id;
`;

module.exports = q14;
