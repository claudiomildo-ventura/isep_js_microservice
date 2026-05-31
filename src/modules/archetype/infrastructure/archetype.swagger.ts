import { HttpStatus } from '@nestjs/common';
import { ApiOperationOptions, ApiResponseOptions, ApiBodyOptions } from '@nestjs/swagger';
import { CreateArchetypeSolutionDto } from '../dto/create-archetype-solution.dto';
import { ArchetypeSolutionResponseDto } from '../dto/archetype-solution-response.dto';

export interface ICreateSolutionSwagger {
  operation: ApiOperationOptions;
  body: ApiBodyOptions;
  responses: {
    created: ApiResponseOptions;
    badRequest: ApiResponseOptions;
    internalServerError: ApiResponseOptions;
  };
}

export const CREATE_SOLUTION_SWAGGER: ICreateSolutionSwagger = {
  operation: {
    summary: 'Generate a scaffold solution',
    description:
      'Creates a new archetype solution based on the provided configuration and table definitions.',
  },
  body: {
    type: CreateArchetypeSolutionDto,
    description:
      'Payload describing the architecture, database settings and table definitions for the scaffold.',
  },
  responses: {
    created: {
      status: HttpStatus.CREATED,
      description: 'Solution successfully generated.',
      type: ArchetypeSolutionResponseDto,
    },
    badRequest: {
      status: HttpStatus.BAD_REQUEST,
      description: 'Invalid request payload.',
    },
    internalServerError: {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      description: 'Unexpected server error.',
    },
  },
};
