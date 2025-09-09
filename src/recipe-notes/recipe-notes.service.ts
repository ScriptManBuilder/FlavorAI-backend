import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRecipeNoteDto } from './dto/create-recipe-note.dto';
import { UpdateRecipeNoteDto } from './dto/update-recipe-note.dto';

@Injectable()
export class RecipeNotesService {
  constructor(private prisma: PrismaService) {}

  async create(
    recipeId: string,
    userId: string,
    createRecipeNoteDto: CreateRecipeNoteDto,
  ) {
    const recipe = await this.prisma.recipe.findUnique({
      where: { id: recipeId },
    });

    if (!recipe) {
      throw new NotFoundException('Recipe not found');
    }

    const note = await this.prisma.recipeNote.create({
      data: {
        ...createRecipeNoteDto,
        recipeId,
        userId,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return note;
  }

  async findByRecipe(recipeId: string) {
    const recipe = await this.prisma.recipe.findUnique({
      where: { id: recipeId },
    });

    if (!recipe) {
      throw new NotFoundException('Recipe not found');
    }

    const notes = await this.prisma.recipeNote.findMany({
      where: { recipeId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return notes;
  }

  async findByUser(userId: string) {
    const notes = await this.prisma.recipeNote.findMany({
      where: { userId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
        recipe: {
          select: {
            id: true,
            title: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return notes;
  }

  async update(
    id: string,
    userId: string,
    updateRecipeNoteDto: UpdateRecipeNoteDto,
  ) {
    const note = await this.prisma.recipeNote.findUnique({
      where: { id },
    });

    if (!note) {
      throw new NotFoundException('Note not found');
    }

    if (note.userId !== userId) {
      throw new ForbiddenException('You can only update your own notes');
    }

    const updatedNote = await this.prisma.recipeNote.update({
      where: { id },
      data: updateRecipeNoteDto,
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return updatedNote;
  }

  async remove(id: string, userId: string) {
    const note = await this.prisma.recipeNote.findUnique({
      where: { id },
    });

    if (!note) {
      throw new NotFoundException('Note not found');
    }

    if (note.userId !== userId) {
      throw new ForbiddenException('You can only delete your own notes');
    }

    await this.prisma.recipeNote.delete({
      where: { id },
    });

    return { message: 'Note deleted successfully' };
  }
}
