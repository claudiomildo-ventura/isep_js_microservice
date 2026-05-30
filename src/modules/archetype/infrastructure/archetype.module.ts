import { Module } from '@nestjs/common';
import { ArchetypeController } from './archetype.controller';
import { ArchetypeService } from '../application/archetype.service';

@Module({
  controllers: [ArchetypeController],
  providers: [
    {
      provide: 'ARCHETYPE_SERVICE',
      useClass: ArchetypeService,
    },
    {
      provide: 'SCAFFOLD_GENERATOR_SERVICE',
      useValue: {
        generateScaffold: async () => {
          // placeholder — replace with real implementation
        },
      },
    },
  ],
})
export class ArchetypeModule {}
