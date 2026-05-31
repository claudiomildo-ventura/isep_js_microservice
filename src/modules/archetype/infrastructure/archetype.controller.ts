import { Body, Controller, Post, HttpCode, HttpStatus } from '@nestjs/common';
import { Inject } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBody,
  ApiResponse,
  ApiConsumes,
  ApiProduces,
} from '@nestjs/swagger';
import { IArchetypeService } from '../domain/archetype.interface';
import { CreateArchetypeSolutionDto } from '../dto/create-archetype-solution.dto';
import { ArchetypeSolutionResponseDto } from '../dto/archetype-solution-response.dto';
import { CREATE_SOLUTION_SWAGGER } from './archetype.swagger';

@ApiTags('archetype')
@Controller('archetype')
export class ArchetypeController {
  constructor(
    @Inject('ARCHETYPE_SERVICE')
    private readonly archetypeService: IArchetypeService,
  ) {}

  @Post('solution')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation(CREATE_SOLUTION_SWAGGER.operation)
  @ApiConsumes('application/json')
  @ApiProduces('application/json')
  @ApiBody(CREATE_SOLUTION_SWAGGER.body)
  @ApiResponse(CREATE_SOLUTION_SWAGGER.responses.created)
  @ApiResponse(CREATE_SOLUTION_SWAGGER.responses.badRequest)
  @ApiResponse(CREATE_SOLUTION_SWAGGER.responses.internalServerError)
  async createSolution(
    @Body() dto: CreateArchetypeSolutionDto,
  ): Promise<ArchetypeSolutionResponseDto> {
    return this.archetypeService.createSolution(dto);
  }
}
