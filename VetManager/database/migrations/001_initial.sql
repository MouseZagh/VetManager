BEGIN;
CREATE TABLE tutor (
 id_tutor integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 nome varchar(100) NOT NULL CHECK (btrim(nome) <> ''),
 cpf char(11) NOT NULL UNIQUE CHECK (cpf ~ '^[0-9]{11}$'),
 telefone varchar(20), endereco varchar(255)
);
CREATE TABLE animal (
 id_animal integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 id_tutor integer NOT NULL REFERENCES tutor(id_tutor),
 nome varchar(100) NOT NULL CHECK (btrim(nome) <> ''),
 especie varchar(50) NOT NULL CHECK (especie IN ('Cachorro','Gato','Ave','Outra')),
 raca varchar(100), data_nascimento date,
 sexo char(1) CHECK (sexo IN ('M','F','I')),
 peso numeric(6,2) CHECK (peso > 0)
);
CREATE TABLE veterinario (
 id_veterinario integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 nome varchar(100) NOT NULL, crmv varchar(20) NOT NULL UNIQUE,
 especialidade varchar(100), telefone varchar(20)
);
CREATE TABLE atendimento (
 id_atendimento integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 id_animal integer NOT NULL REFERENCES animal(id_animal),
 id_veterinario integer NOT NULL REFERENCES veterinario(id_veterinario),
 data_hora timestamptz NOT NULL,
 status varchar(20) NOT NULL DEFAULT 'Agendado' CHECK (status IN ('Agendado','Realizado','Cancelado'))
);
CREATE TABLE prontuario (
 id_prontuario integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 id_atendimento integer NOT NULL UNIQUE REFERENCES atendimento(id_atendimento),
 sintomas text, diagnostico text, tratamento_prescrito text
);
CREATE INDEX idx_animal_tutor ON animal(id_tutor);
CREATE INDEX idx_atendimento_animal ON atendimento(id_animal);
CREATE INDEX idx_atendimento_vet_data ON atendimento(id_veterinario,data_hora);
CREATE UNIQUE INDEX idx_atendimento_horario ON atendimento(id_veterinario,data_hora) WHERE status <> 'Cancelado';
CREATE VIEW vw_animais_tutores AS
 SELECT a.id_animal,a.nome,a.especie,a.raca,a.peso,t.id_tutor,t.nome AS tutor
 FROM animal a JOIN tutor t ON t.id_tutor=a.id_tutor;
COMMIT;
