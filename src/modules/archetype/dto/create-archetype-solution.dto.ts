import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsNumber,
  ValidateNested,
} from 'class-validator';
import { CreateArchetypeTableDto } from './create-archetype-table.dto';

export class CreateArchetypeSolutionDto {
  @ApiProperty()
  @IsBoolean()
  autoCreated!: boolean;

  @ApiProperty({ description: '0=MVC | 1=HEXAGONAL' })
  @IsNumber()
  architecture!: number;

  @ApiProperty({ description: '0=SQLITE | 1=SQL_SERVER | 2=MYSQL' })
  @IsNumber()
  databasePlatform!: number;

  @ApiProperty({ description: '0=FIREDAC | 1=HIBERNATE | 2=ZEOS' })
  @IsNumber()
  databaseEngineer!: number;

  @ApiProperty({ description: '0=DELPHI_XE10 | 1=LAZARUS | 2=INTELLIJ_IDEA' })
  @IsNumber()
  engineeringPlatform!: number;

  @ApiProperty({ description: '0=DELPHI_MDI | 1=ANGULAR' })
  @IsNumber()
  template!: number;

  @ApiProperty({ description: '0=TEMPLATE_ONLY | 1=API_WITH_MODEL | 2=API_WITHOUT_MODEL | 3=VIEW_API' })
  @IsNumber()
  projectTemplate!: number;

  @ApiProperty({ type: [CreateArchetypeTableDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateArchetypeTableDto)
  tables!: CreateArchetypeTableDto[];
}
