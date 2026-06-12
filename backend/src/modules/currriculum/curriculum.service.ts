import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { Curriculum } from '../../entities/curriculum.entity';
import { AcademicData } from '../../entities/academic-data.entity';
import { WorkExperience } from '../../entities/work-experience.entity';
import { DualPractice } from '../../entities/dual-practice.entity';
import { AditionalInformation } from '../../entities/aditional-information.entity';
import { PersonalData } from '../../entities/personal-data.entity'; // ← nuevo
import { CreateCurriculumDto } from './dto/create-curriculum.dto';

@Injectable()
export class CurriculumService {
  constructor(private dataSource: DataSource) {}

  async create(dto: CreateCurriculumDto) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // 1. Curriculum
      const curriculum = new Curriculum();
      curriculum.user_id = dto.user_id;
      const savedCurriculum = await queryRunner.manager.save(curriculum);

      // 2. academic_datas
      if (dto.academic?.length > 0) {
        const items = dto.academic.map((a) => {
          const item = new AcademicData();
          item.curriculum_id = savedCurriculum.id;
          item.institution = a.institution;
          item.qualification = a.qualification;
          item.start_date = new Date(a.start_date);
          item.end_date = a.end_date ? new Date(a.end_date) : null;
          return item;
        });
        await queryRunner.manager.save(items);
      }

      // 3. work_experiences
      if (dto.work?.length > 0) {
        const items = dto.work.map((w) => {
          const item = new WorkExperience();
          item.curriculum_id = savedCurriculum.id;
          item.company = w.company;
          item.position = w.position;
          item.start_date = new Date(w.start_date);
          item.end_date = w.end_date ? new Date(w.end_date) : null;
          item.description = w.description || null;
          return item;
        });
        await queryRunner.manager.save(items);
      }

      // 4. dual_practices (sin curriculum_id por diseño de BD)
      if (dto.dual?.length > 0) {
        const items = dto.dual.map((d) => {
          const item = new DualPractice();
          item.date = new Date(d.date);
          item.institution = d.institution;
          item.learning_position = d.learning_position;
          item.activities = d.activities;
          return item;
        });
        await queryRunner.manager.save(items);
      }

      // 5. aditional_informations
      if (dto.additional?.length > 0) {
        const items = dto.additional.map((ad) => {
          const item = new AditionalInformation();
          item.curriculum_id = savedCurriculum.id;
          item.date = new Date(ad.date);
          item.institution = ad.institution;
          item.achievement = ad.achievement;
          item.detail = ad.detail;
          return item;
        });
        await queryRunner.manager.save(items);
      }

      // 6. personal_datas ← nuevo
      if (dto.personal?.length > 0) {
        const items = dto.personal.map((p) => {
          const item = new PersonalData();
          item.curriculum_id = savedCurriculum.id;
          item.address = p.address || null;
          item.birthdate = p.birthdate || null;
          item.nationality = p.nationality || null;
          item.emergency_contact_name = p.emergency_contact_name || null;
          item.emergency_contact_phone = p.emergency_contact_phone || null;
          item.blood_type = p.blood_type || null;
          return item;
        });
        await queryRunner.manager.save(items);
      }

      await queryRunner.commitTransaction();

      return {
        message: 'Curriculum guardado correctamente',
        curriculum_id: savedCurriculum.id,
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async findByUser(userId: number) {
    const repo = this.dataSource.getRepository(Curriculum);
    return repo.find({
      where: { user_id: userId },
      relations: [
        'academic_datas',
        'work_experiences',
        'aditional_informations',
        'personal_datas', // ← faltaba
      ],
    });
  }
}