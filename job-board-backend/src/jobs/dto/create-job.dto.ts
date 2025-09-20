import { IsString, IsNumber, IsOptional, IsDateString, Min, Max } from 'class-validator';

export class CreateJobDto {
  @IsString()
  title: string;

  @IsString()
  company: string;

  @IsString()
  location: string;

  @IsNumber()
  @Min(0)
  salaryMin: number;

  @IsNumber()
  @Min(0)
  salaryMax: number;

  @IsString()
  jobType: string;

  @IsString()
  experience: string;

  @IsString()
  description: string;

  @IsOptional()
  @IsString()
  logo?: string;

  @IsDateString()
  deadline: string;
}
