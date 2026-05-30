import { Injectable, Inject } from '@nestjs/common';
import { IArchetypeService } from '../domain/archetype.interface';
import { IScaffoldGeneratorService } from '../domain/scaffold-generator.interface';
import { CreateArchetypeSolutionDto } from '../dto/create-archetype-solution.dto';
import { ArchetypeSolutionResponseDto } from '../dto/archetype-solution-response.dto';

const ARCHITECTURE = ['mvc', 'hexagonal', 'domain-driven-design', 'mediatr'];
const PLATFORM = ['delphi-xe10', 'lazarus', 'intellij-idea', 'visual-studio'];
const PROJECT_TPL = ['template-only', 'api-with-model', 'api-without-model', 'view-api'];

@Injectable()
export class ArchetypeService implements IArchetypeService {
  constructor(
    @Inject('SCAFFOLD_GENERATOR_SERVICE')
    private readonly scaffoldGenerator: IScaffoldGeneratorService,
  ) {}

  async createSolution(dto: CreateArchetypeSolutionDto): Promise<ArchetypeSolutionResponseDto> {
    if (!dto.autoCreated) {
      return {
        autoCreated: dto.autoCreated,
        architecture: dto.architecture,
        databasePlatform: dto.databasePlatform,
        databaseEngineer: dto.databaseEngineer,
        engineeringPlatform: dto.engineeringPlatform,
        template: dto.template,
        projectTemplate: dto.projectTemplate,
        data: '',
        tables: dto.tables,
      };
    }

    const archKey = ARCHITECTURE[dto.architecture];
    const baseOutput = `output/${archKey}`;
    const basePackage = `com.isep.${archKey.replace(/-/g, '')}`;

    for (const table of dto.tables) {
      const className = table.name.charAt(0).toUpperCase() + table.name.slice(1);

      switch (dto.projectTemplate) {
        case 0: // TEMPLATE_ONLY
          await this.scaffoldGenerator.generateScaffold(
            'SINGLETON',
            className,
            basePackage,
            `${baseOutput}/domain/models`,
          );
          break;

        case 2: // API_WITHOUT_MODEL
          await this.scaffoldGenerator.generateScaffold(
            'FACTORY',
            className,
            basePackage,
            `${baseOutput}/domain/service`,
          );
          await this.scaffoldGenerator.generateScaffold(
            'STRATEGY',
            className,
            basePackage,
            `${baseOutput}/adapter/output`,
          );
          await this.scaffoldGenerator.generateScaffold(
            'DECORATOR',
            className,
            basePackage,
            `${baseOutput}/adapter/input`,
          );
          break;

        case 1: // API_WITH_MODEL
        case 3: // VIEW_API
          await this.scaffoldGenerator.generateScaffold(
            'FACTORY',
            className,
            basePackage,
            `${baseOutput}/domain/service`,
          );
          await this.scaffoldGenerator.generateScaffold(
            'STRATEGY',
            className,
            basePackage,
            `${baseOutput}/adapter/output`,
          );
          await this.scaffoldGenerator.generateScaffold(
            'DECORATOR',
            className,
            basePackage,
            `${baseOutput}/adapter/input`,
          );
          await this.scaffoldGenerator.generateScaffold(
            'SINGLETON',
            className,
            basePackage,
            `${baseOutput}/domain/models`,
          );
          break;
      }
    }

    return {
      autoCreated: dto.autoCreated,
      architecture: dto.architecture,
      databasePlatform: dto.databasePlatform,
      databaseEngineer: dto.databaseEngineer,
      engineeringPlatform: dto.engineeringPlatform,
      template: dto.template,
      projectTemplate: dto.projectTemplate,
      data: baseOutput,
      tables: dto.tables,
    };
  }
}
