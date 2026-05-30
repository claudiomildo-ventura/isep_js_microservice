import { Body, Controller, Post } from '@nestjs/common';
import { Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { IArchetypeService } from '../domain/archetype.interface';
import { CreateArchetypeSolutionDto } from '../dto/create-archetype-solution.dto';
import { ArchetypeSolutionResponseDto } from '../dto/archetype-solution-response.dto';

@ApiTags('archetype')
@Controller('archetype')
export class ArchetypeController {
  constructor(
    @Inject('ARCHETYPE_SERVICE')
    private readonly archetypeService: IArchetypeService,
  ) {}

  @Post('solution')
  async createSolution(
    @Body() dto: CreateArchetypeSolutionDto,
  ): Promise<ArchetypeSolutionResponseDto> {
    return this.archetypeService.createSolution(dto);
  }
}
