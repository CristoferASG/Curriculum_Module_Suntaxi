import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Curriculum } from './curriculum.entity';

@Entity({ name: 'aditional_informations' })
export class AditionalInformation {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'bigint' })
  curriculum_id: number;

  @Column({ type: 'date' })
  date: Date;

  @Column({ type: 'varchar', length: 255 })
  institution: string;

  @Column({ type: 'varchar', length: 255 })
  achievement: string;

  @Column({ type: 'text' })
  detail: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Curriculum, (c) => c.aditional_informations)
  @JoinColumn({ name: 'curriculum_id' })
  curriculum: Curriculum;
}