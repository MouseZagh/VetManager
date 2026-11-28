-- Animais e tutores
SELECT * FROM vw_animais_tutores ORDER BY nome;
-- Quantidade por tutor, incluindo tutores sem animais
SELECT t.id_tutor,t.nome,COUNT(a.id_animal) AS total FROM tutor t LEFT JOIN animal a USING(id_tutor) GROUP BY t.id_tutor,t.nome ORDER BY total DESC;
-- Agenda dos veterinarios
SELECT at.data_hora,at.status,a.nome AS animal,v.nome AS veterinario FROM atendimento at JOIN animal a USING(id_animal) JOIN veterinario v USING(id_veterinario) ORDER BY at.data_hora;
-- Historico clinico
SELECT a.nome,at.data_hora,p.diagnostico,p.tratamento_prescrito FROM animal a JOIN atendimento at USING(id_animal) LEFT JOIN prontuario p USING(id_atendimento) ORDER BY at.data_hora DESC;
