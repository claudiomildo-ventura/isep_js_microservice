import { CreateArchetypeSolutionDto } from '../dto/create-archetype-solution.dto';
import { ArchetypeSolutionResponseDto } from '../dto/archetype-solution-response.dto';

export interface IArchetypeService {
  createSolution(dto: CreateArchetypeSolutionDto): Promise<ArchetypeSolutionResponseDto>;
}
