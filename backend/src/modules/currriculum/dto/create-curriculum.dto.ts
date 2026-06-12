import { IsArray, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class AcademicDataDto {
  @IsString() institution: string;
  @IsString() qualification: string;
  @IsString() start_date: string;
  @IsOptional() @IsString() end_date: string;
}

class WorkExperienceDto {
  @IsString() company: string;
  @IsString() position: string;
  @IsString() start_date: string;
  @IsOptional() @IsString() end_date: string;
  @IsOptional() @IsString() description: string;
}

class DualPracticeDto {
  @IsString() date: string;
  @IsString() institution: string;
  @IsString() learning_position: string;
  @IsString() activities: string;
}

class AditionalInformationDto {
  @IsString() date: string;
  @IsString() institution: string;
  @IsString() achievement: string;
  @IsString() detail: string;
}

class PersonalDataDto {
  @IsOptional() @IsString() address: string;
  @IsOptional() @IsString() birthdate: string;
  @IsOptional() @IsString() nationality: string;
  @IsOptional() @IsString() emergency_contact_name: string;
  @IsOptional() @IsString() emergency_contact_phone: string;
  @IsOptional() @IsString() blood_type: string;
}

export class CreateCurriculumDto {
  @IsNumber()
  user_id: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AcademicDataDto)
  academic: AcademicDataDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => WorkExperienceDto)
  work: WorkExperienceDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DualPracticeDto)
  dual: DualPracticeDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AditionalInformationDto)
  additional: AditionalInformationDto[];

  @IsOptional()          // personal puede venir vacío o ausente
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PersonalDataDto)
  personal?: PersonalDataDto[];
}