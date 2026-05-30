import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateArchetypeFieldDto {
  @ApiProperty()
  @IsNumber()
  id!: number;

  @ApiProperty()
  @IsNumber()
  tableRelationId!: number;

  @ApiProperty()
  @IsString()
  columnName!: string;

  @ApiProperty()
  @IsString()
  type!: string;

  @ApiProperty({ nullable: true })
  @IsString()
  @IsOptional()
  index!: string | null;

  @ApiProperty()
  @IsNumber()
  length!: number;

  @ApiProperty()
  @IsNumber()
  sequence!: number;

  @ApiProperty()
  @IsBoolean()
  isAutoCreated!: boolean;

  @ApiProperty()
  @IsBoolean()
  isPrimaryKey!: boolean;

  @ApiProperty()
  @IsBoolean()
  isForeignKey!: boolean;

  @ApiProperty()
  @IsBoolean()
  isIndex!: boolean;

  @ApiProperty()
  @IsBoolean()
  isNotNull!: boolean;
}
