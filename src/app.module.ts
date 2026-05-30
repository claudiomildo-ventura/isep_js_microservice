import { Module } from '@nestjs/common';
import { ArchetypeModule } from './modules/archetype/infrastructure/archetype.module';

@Module({
  imports: [ArchetypeModule],
})
export class AppModule {}
