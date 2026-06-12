import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CurriculumModule } from './modules/currriculum/curriculum.module';

import { User } from './entities/user.entity';
import { Curriculum } from './entities/curriculum.entity';
import { AcademicData } from './entities/academic-data.entity';
import { WorkExperience } from './entities/work-experience.entity';
import { DualPractice } from './entities/dual-practice.entity';
import { AditionalInformation } from './entities/aditional-information.entity';
import { PersonalData } from './entities/personal-data.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT, 10) || 5432,
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'password',
      database: process.env.DB_NAME || 'dbPracticas',
      entities: [
        User,
        Curriculum,
        AcademicData,
        WorkExperience,
        DualPractice,
        AditionalInformation,
        PersonalData,
      ],
      synchronize: false, // Nunca usar true en producción
      logging: true,
    }),
    CurriculumModule,
  ],
})
export class AppModule {}