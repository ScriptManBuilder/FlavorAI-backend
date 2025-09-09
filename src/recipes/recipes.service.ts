import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRecipeDto } from './dto/create-recipe.dto';
import { FilterRecipesDto } from './dto/filter-recipes.dto';
import { UpdateRecipeDto } from './dto/update-recipe.dto';

@Injectable()
export class RecipesService {
  constructor(private prisma: PrismaService) {}

  async create(createRecipeDto: CreateRecipeDto, authorId: string) {
    const recipe = await this.prisma.recipe.create({
      data: {
        ...createRecipeDto,
        authorId,
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        ratings: {
          select: {
            rating: true,
          },
        },
        _count: {
          select: {
            ratings: true,
          },
        },
      },
    });

    return this.formatRecipeResponse(recipe);
  }

  async findAll(filterDto: FilterRecipesDto) {
    const {
      search,
      cuisine,
      difficulty,
      tags,
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = filterDto;

    const skip = (page - 1) * limit;
    const take = limit;

    const where: any = {};

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { ingredients: { hasSome: [search] } },
        { tags: { hasSome: [search] } },
      ];
    }

    if (cuisine) {
      where.cuisine = { contains: cuisine, mode: 'insensitive' };
    }

    if (difficulty) {
      where.difficulty = difficulty;
    }

    if (tags) {
      const tagArray = tags.split(',').map((tag) => tag.trim());
      where.tags = { hasSome: tagArray };
    }

    const orderBy: any = {
      [sortBy]: sortOrder,
    };

    const [recipes, total] = await Promise.all([
      this.prisma.recipe.findMany({
        where,
        skip,
        take,
        orderBy,
        include: {
          author: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
          ratings: {
            select: {
              rating: true,
            },
          },
          _count: {
            select: {
              ratings: true,
            },
          },
        },
      }),
      this.prisma.recipe.count({ where }),
    ]);

    const formattedRecipes = recipes.map((recipe) =>
      this.formatRecipeResponse(recipe),
    );

    return {
      recipes: formattedRecipes,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const recipe = await this.prisma.recipe.findUnique({
      where: { id },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        ratings: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        recipeNotes: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        _count: {
          select: {
            ratings: true,
          },
        },
      },
    });

    if (!recipe) {
      throw new NotFoundException('Recipe not found');
    }

    return this.formatRecipeResponse(recipe);
  }

  async findByUser(userId: string, filterDto: FilterRecipesDto) {
    const {
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = filterDto;

    const skip = (page - 1) * limit;
    const take = limit;

    const orderBy: any = {
      [sortBy]: sortOrder,
    };

    const [recipes, total] = await Promise.all([
      this.prisma.recipe.findMany({
        where: { authorId: userId },
        skip,
        take,
        orderBy,
        include: {
          author: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
          ratings: {
            select: {
              rating: true,
            },
          },
          _count: {
            select: {
              ratings: true,
            },
          },
        },
      }),
      this.prisma.recipe.count({ where: { authorId: userId } }),
    ]);

    const formattedRecipes = recipes.map((recipe) =>
      this.formatRecipeResponse(recipe),
    );

    return {
      recipes: formattedRecipes,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async update(id: string, updateRecipeDto: UpdateRecipeDto, userId: string) {
    const recipe = await this.prisma.recipe.findUnique({
      where: { id },
    });

    if (!recipe) {
      throw new NotFoundException('Recipe not found');
    }

    if (recipe.authorId !== userId) {
      throw new ForbiddenException('You can only update your own recipes');
    }

    const updatedRecipe = await this.prisma.recipe.update({
      where: { id },
      data: updateRecipeDto,
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        ratings: {
          select: {
            rating: true,
          },
        },
        _count: {
          select: {
            ratings: true,
          },
        },
      },
    });

    return this.formatRecipeResponse(updatedRecipe);
  }

  async remove(id: string, userId: string) {
    const recipe = await this.prisma.recipe.findUnique({
      where: { id },
    });

    if (!recipe) {
      throw new NotFoundException('Recipe not found');
    }

    if (recipe.authorId !== userId) {
      throw new ForbiddenException('You can only delete your own recipes');
    }

    await this.prisma.recipe.delete({
      where: { id },
    });

    return { message: 'Recipe deleted successfully' };
  }

  private formatRecipeResponse(recipe: any) {
    const ratings = recipe.ratings || [];
    const avgRating =
      ratings.length > 0
        ? ratings.reduce((sum: number, r: any) => sum + r.rating, 0) /
          ratings.length
        : 0;

    return {
      ...recipe,
      avgRating: Number(avgRating.toFixed(1)),
      ratingsCount: recipe._count?.ratings || 0,
    };
  }
}
