import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CurriculumService } from './curriculum.service';
import { CurriculumController } from './curriculum.controller';
import { Curriculum } from '../../entities/curriculum.entity';
import { AcademicData } from '../../entities/academic-data.entity';
import { WorkExperience } from '../../entities/work-experience.entity';
import { DualPractice } from '../../entities/dual-practice.entity';
import { AditionalInformation } from '../../entities/aditional-information.entity';
import { PersonalData } from '../../entities/personal-data.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Curriculum,
      AcademicData,
      WorkExperience,
      DualPractice,
      AditionalInformation,
      PersonalData, // ← faltaba
    ]),
  ],
  controllers: [CurriculumController],
  providers: [CurriculumService],
})
export class CurriculumModule {}