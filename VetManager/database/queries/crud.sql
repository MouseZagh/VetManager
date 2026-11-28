-- Exercicio reversivel: nenhuma alteracao permanece.
BEGIN;
INSERT INTO tutor(nome,cpf) VALUES ('Tutor teste','00000000999') RETURNING id_tutor;
INSERT INTO animal(id_tutor,nome,especie) SELECT id_tutor,'Mel','Gato' FROM tutor WHERE cpf='00000000999' RETURNING *;
SELECT * FROM animal WHERE nome='Mel';
UPDATE animal SET peso=4.5 WHERE id_tutor=(SELECT id_tutor FROM tutor WHERE cpf='00000000999') RETURNING *;
DELETE FROM animal WHERE id_tutor=(SELECT id_tutor FROM tutor WHERE cpf='00000000999');
DELETE FROM tutor WHERE cpf='00000000999';
ROLLBACK;
