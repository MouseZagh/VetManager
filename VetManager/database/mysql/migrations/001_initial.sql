CREATE TABLE tutor (
 id_tutor INT AUTO_INCREMENT PRIMARY KEY,
 nome varchar(100) NOT NULL CHECK (trim(nome) <> ''),
 cpf char(11) NOT NULL UNIQUE CHECK (REGEXP_LIKE(cpf, '^[0-9]{11}$', 'c')),
 telefone varchar(20), endereco varchar(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;
CREATE TABLE animal (
 id_animal INT AUTO_INCREMENT PRIMARY KEY,
 id_tutor INT NOT NULL, FOREIGN KEY (id_tutor) REFERENCES tutor(id_tutor),
 nome varchar(100) NOT NULL CHECK (trim(nome) <> ''),
 especie varchar(50) NOT NULL CHECK (especie IN ('Cachorro','Gato','Ave','Outra')),
 raca varchar(100), data_nascimento date,
 sexo char(1) CHECK (sexo IN ('M','F','I')),
 peso numeric(6,2) CHECK (peso > 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;
CREATE TABLE veterinario (
 id_veterinario INT AUTO_INCREMENT PRIMARY KEY,
 nome varchar(100) NOT NULL, crmv varchar(20) NOT NULL UNIQUE,
 especialidade varchar(100), telefone varchar(20)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;
CREATE TABLE atendimento (
 id_atendimento INT AUTO_INCREMENT PRIMARY KEY,
 id_animal INT NOT NULL, FOREIGN KEY (id_animal) REFERENCES animal(id_animal),
 id_veterinario INT NOT NULL, FOREIGN KEY (id_veterinario) REFERENCES veterinario(id_veterinario),
 data_hora DATETIME NOT NULL,
 status varchar(20) NOT NULL DEFAULT 'Agendado' CHECK (status IN ('Agendado','Realizado','Cancelado')),
 horario_ativo DATETIME GENERATED ALWAYS AS (CASE WHEN status <> 'Cancelado' THEN data_hora ELSE NULL END) STORED
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;
CREATE TABLE prontuario (
 id_prontuario INT AUTO_INCREMENT PRIMARY KEY,
 id_atendimento INT NOT NULL UNIQUE, FOREIGN KEY (id_atendimento) REFERENCES atendimento(id_atendimento),
 sintomas text, diagnostico text, tratamento_prescrito text
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;
CREATE INDEX idx_animal_tutor ON animal(id_tutor);
CREATE INDEX idx_atendimento_animal ON atendimento(id_animal);
CREATE INDEX idx_atendimento_vet_data ON atendimento(id_veterinario,data_hora);
CREATE UNIQUE INDEX idx_atendimento_horario ON atendimento(id_veterinario,horario_ativo);
CREATE VIEW vw_animais_tutores AS
 SELECT a.id_animal,a.nome,a.especie,a.raca,a.peso,t.id_tutor,t.nome AS tutor
 FROM animal a JOIN tutor t ON t.id_tutor=a.id_tutor;
