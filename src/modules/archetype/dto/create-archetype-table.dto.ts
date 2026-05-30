import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { CreateArchetypeFieldDto } from './create-archetype-field.dto';

export class CreateArchetypeTableDto {
  @ApiProperty()
  @IsNumber()
  id!: number;

  @ApiProperty()
  @IsString()
  name!: string;

  @ApiProperty({ nullable: true })
  @IsString()
  @IsOptional()
  type!: string | null;

  @ApiProperty()
  @IsBoolean()
  isAutoCreated!: boolean;

  @ApiProperty({ type: [CreateArchetypeFieldDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateArchetypeFieldDto)
  fields!: CreateArchetypeFieldDto[];
}
