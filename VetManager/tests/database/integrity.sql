-- Execute em banco de testes com a migration aplicada. Nenhum dado permanece.
BEGIN;
DO $$
DECLARE t integer; a integer; v integer; at integer;
BEGIN
 INSERT INTO tutor(nome,cpf) VALUES ('Teste','99999999999') RETURNING id_tutor INTO t;
 INSERT INTO animal(id_tutor,nome,especie) VALUES(t,'Teste','Gato') RETURNING id_animal INTO a;
 INSERT INTO veterinario(nome,crmv) VALUES('Teste','TEST-999') RETURNING id_veterinario INTO v;
 INSERT INTO atendimento(id_animal,id_veterinario,data_hora) VALUES(a,v,now()) RETURNING id_atendimento INTO at;
 INSERT INTO prontuario(id_atendimento) VALUES(at);
 BEGIN
  INSERT INTO tutor(nome,cpf) VALUES('Duplicado','99999999999');
  RAISE EXCEPTION 'CPF duplicado aceito';
 EXCEPTION WHEN unique_violation THEN NULL; END;
 BEGIN
  INSERT INTO animal(id_tutor,nome,especie) VALUES(-1,'Orfao','Gato');
  RAISE EXCEPTION 'FK invalida aceita';
 EXCEPTION WHEN foreign_key_violation THEN NULL; END;
 BEGIN
  UPDATE animal SET peso=-1 WHERE id_animal=a;
  RAISE EXCEPTION 'Peso negativo aceito';
 EXCEPTION WHEN check_violation THEN NULL; END;
 BEGIN
  INSERT INTO prontuario(id_atendimento) VALUES(at);
  RAISE EXCEPTION 'Prontuario duplicado aceito';
 EXCEPTION WHEN unique_violation THEN NULL; END;
 BEGIN
  DELETE FROM tutor WHERE id_tutor=t;
  RAISE EXCEPTION 'Exclusao de tutor vinculado aceita';
 EXCEPTION WHEN foreign_key_violation THEN NULL; END;
 BEGIN
  INSERT INTO atendimento(id_animal,id_veterinario,data_hora) SELECT a,v,data_hora FROM atendimento WHERE id_atendimento=at;
  RAISE EXCEPTION 'Horario duplicado aceito';
 EXCEPTION WHEN unique_violation THEN NULL; END;
 IF NOT EXISTS(SELECT 1 FROM vw_animais_tutores WHERE id_animal=a AND id_tutor=t) THEN RAISE EXCEPTION 'View incorreta'; END IF;
 RAISE NOTICE '7 verificacoes aprovadas';
END $$;
ROLLBACK;
