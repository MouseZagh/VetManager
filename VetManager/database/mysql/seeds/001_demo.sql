-- Executar uma vez em banco de desenvolvimento vazio. Dados fictícios.
START TRANSACTION;
INSERT INTO tutor(nome,cpf,telefone) VALUES ('Carlos Exemplo','00000000001','0000-0001'),('Ana Exemplo','00000000002','0000-0002'),('Pedro Exemplo','00000000003','0000-0003');
INSERT INTO animal(id_tutor,nome,especie,raca,peso) SELECT id_tutor,'Rex','Cachorro','Labrador',25 FROM tutor WHERE cpf='00000000001';
INSERT INTO animal(id_tutor,nome,especie,raca,peso) SELECT id_tutor,'Luna','Gato','Persa',4 FROM tutor WHERE cpf='00000000002';
INSERT INTO veterinario(nome,crmv,especialidade) VALUES ('Veterinaria Exemplo','DEMO-001','Clinica geral');
INSERT INTO atendimento(id_animal,id_veterinario,data_hora,status) SELECT a.id_animal,v.id_veterinario,'2026-01-15 12:00:00','Realizado' FROM animal a CROSS JOIN veterinario v WHERE a.nome='Rex' AND v.crmv='DEMO-001';
INSERT INTO prontuario(id_atendimento,diagnostico) SELECT id_atendimento,'Registro ficticio' FROM atendimento WHERE status='Realizado';
COMMIT;
