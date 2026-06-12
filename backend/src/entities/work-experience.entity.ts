import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Curriculum } from './curriculum.entity';

@Entity({ name: 'work_experiences' })
export class WorkExperience {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'bigint' })
  curriculum_id: number;

  @Column({ type: 'varchar', length: 255 })
  company: string;

  @Column({ type: 'varchar', length: 255, name: 'position' })
  position: string;

  @Column({ type: 'date' })
  start_date: Date;

  @Column({ type: 'date', nullable: true })
  end_date: Date;

  @Column({ type: 'text', nullable: true })
  description: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Curriculum, (c) => c.work_experiences)
  @JoinColumn({ name: 'curriculum_id' })
  curriculum: Curriculum;
}