import { Module } from '@nestjs/common';
import { RecipeNotesController } from './recipe-notes.controller';
import { RecipeNotesService } from './recipe-notes.service';

@Module({
  controllers: [RecipeNotesController],
  providers: [RecipeNotesService],
  exports: [RecipeNotesService],
})
export class RecipeNotesModule {}
