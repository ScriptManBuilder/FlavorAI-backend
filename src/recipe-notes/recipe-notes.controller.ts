import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Request,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateRecipeNoteDto } from './dto/create-recipe-note.dto';
import { UpdateRecipeNoteDto } from './dto/update-recipe-note.dto';
import { RecipeNotesService } from './recipe-notes.service';

@Controller()
export class RecipeNotesController {
  constructor(private readonly recipeNotesService: RecipeNotesService) {}

  @UseGuards(JwtAuthGuard)
  @Post('recipes/:recipeId/notes')
  create(
    @Param('recipeId') recipeId: string,
    @Body() createRecipeNoteDto: CreateRecipeNoteDto,
    @Request() req,
  ) {
    return this.recipeNotesService.create(
      recipeId,
      req.user.id,
      createRecipeNoteDto,
    );
  }

  @Get('recipes/:recipeId/notes')
  findByRecipe(@Param('recipeId') recipeId: string) {
    return this.recipeNotesService.findByRecipe(recipeId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('users/notes')
  findByUser(@Request() req) {
    return this.recipeNotesService.findByUser(req.user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Put('notes/:id')
  update(
    @Param('id') id: string,
    @Body() updateRecipeNoteDto: UpdateRecipeNoteDto,
    @Request() req,
  ) {
    return this.recipeNotesService.update(id, req.user.id, updateRecipeNoteDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('notes/:id')
  remove(@Param('id') id: string, @Request() req) {
    return this.recipeNotesService.remove(id, req.user.id);
  }
}
