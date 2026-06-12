import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { User } from './user.entity';
import { AcademicData } from  './academic-data.entity';
import { WorkExperience } from  './work-experience.entity';
import { AditionalInformation } from    './aditional-information.entity';
import { PersonalData } from   './personal-data.entity';

@Entity({ name: 'curriculums' })
export class Curriculum {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'bigint' })
  user_id: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => User, (u) => u.curriculums)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToMany(() => AcademicData, (a) => a.curriculum)
  academic_datas: AcademicData[];

  @OneToMany(() => WorkExperience, (w) => w.curriculum)
  work_experiences: WorkExperience[];

  @OneToMany(() => AditionalInformation, (a) => a.curriculum)
  aditional_informations: AditionalInformation[];

  @OneToMany(() => PersonalData, (p) => p.curriculum)
  personal_datas: PersonalData[];
}