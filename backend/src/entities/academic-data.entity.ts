import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Curriculum } from './curriculum.entity';

@Entity({ name: 'academic_datas' })
export class AcademicData {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'bigint' })
  curriculum_id: number;

  @Column({ type: 'varchar', length: 255 })
  institution: string;

  @Column({ type: 'varchar', length: 255 })
  qualification: string;

  @Column({ type: 'date' })
  start_date: Date;

  @Column({ type: 'date', nullable: true })
  end_date: Date;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Curriculum, (c) => c.academic_datas)
  @JoinColumn({ name: 'curriculum_id' })
  curriculum: Curriculum;
}