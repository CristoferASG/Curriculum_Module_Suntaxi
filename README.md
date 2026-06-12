Se ha configurado parcialmente para pruebas con el usuario de id 3, posteriormente se conectará al login y se traera el id desde allí
Postgres Version:18
Configurar la ip de su dispositivo en curriculum.service.ts
Ejecutar npm i en el proyecto de react y dentro de Backend
Configurar la base de datos local en backend\.env

En pgadmin insertar datos manualmente para pruebas en query (solo simulacion de datos)

1. Roles

sql
INSERT INTO roles (name) VALUES 
('Administrador'),
('Docente'),
('Estudiante'),
('Tutor');

2. Usuario de prueba (ID 3, el que usa tu frontend)

sql
INSERT INTO users (id, names, lastnames, cedula, email, password, phone, role_id, active)
VALUES 
(3, 'Juan', 'Pérez', '1234567890', 'juan@test.com', 'password123', '0991234567', 3, true);

3. Carreras

sql
INSERT INTO careers (name) VALUES 
('Desarrollo de Software'),
('Turismo'),
('Gastronomía'),
('Marketing Digital');

4. Periodos académicos

sql
INSERT INTO academic_periods (name, start_date, end_date) VALUES 
('2024-A', '2024-01-01', '2024-06-30'),
('2024-B', '2024-07-01', '2024-12-31'),
('2025-A', '2025-01-01', '2025-06-30');

5. Empresas

sql
INSERT INTO companies (name, ruc, address, phone, email) VALUES 
('Ministerio de Turismo', '1234567890001', 'Av. Amazonas y Naciones Unidas', '022345678', 'info@turismo.gob.ec'),
('TechCorp Ecuador', '9876543210001', 'Edificio X, Piso 5', '0998765432', 'contacto@techcorp.ec'),
('SECAP', '1111111110001', 'Av. 10 de Agosto', '022222222', 'info@secap.gob.ec');

6. Semestres

sql
INSERT INTO semesters (name, level, required_hours, structural_core) VALUES 
('Primer Semestre', 1, 80, 'Básico'),
('Segundo Semestre', 2, 160, 'Intermedio'),
('Tercer Semestre', 3, 240, 'Avanzado');




