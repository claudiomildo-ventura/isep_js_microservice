import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsNumber,
  IsString,
  ValidateNested,
} from 'class-validator';
import { CreateArchetypeTableDto } from './create-archetype-table.dto';

export class ArchetypeSolutionResponseDto {
  @ApiProperty()
  @IsBoolean()
  autoCreated!: boolean;

  @ApiProperty()
  @IsNumber()
  architecture!: number;

  @ApiProperty()
  @IsNumber()
  databasePlatform!: number;

  @ApiProperty()
  @IsNumber()
  databaseEngineer!: number;

  @ApiProperty()
  @IsNumber()
  engineeringPlatform!: number;

  @ApiProperty()
  @IsNumber()
  template!: number;

  @ApiProperty()
  @IsNumber()
  projectTemplate!: number;

  @ApiProperty({ description: 'Base output path of generated files' })
  @IsString()
  data!: string;

  @ApiProperty({ type: [CreateArchetypeTableDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateArchetypeTableDto)
  tables!: CreateArchetypeTableDto[];
}
