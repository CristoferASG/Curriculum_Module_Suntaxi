import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Curriculum } from './curriculum.entity';

@Entity({ name: 'personal_datas' })
export class PersonalData {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'bigint' })
  curriculum_id: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  address: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  birthdate: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  nationality: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  emergency_contact_name: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  emergency_contact_phone: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  blood_type: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Curriculum, (c) => c.personal_datas)
  @JoinColumn({ name: 'curriculum_id' })
  curriculum: Curriculum;
}