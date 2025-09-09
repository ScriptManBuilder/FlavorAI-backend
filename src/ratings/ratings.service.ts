import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRatingDto } from './dto/create-rating.dto';

@Injectable()
export class RatingsService {
  constructor(private prisma: PrismaService) {}

  async rateRecipe(
    recipeId: string,
    userId: string,
    createRatingDto: CreateRatingDto,
  ) {
    const recipe = await this.prisma.recipe.findUnique({
      where: { id: recipeId },
    });

    if (!recipe) {
      throw new NotFoundException('Recipe not found');
    }

    const existingRating = await this.prisma.rating.findUnique({
      where: {
        recipeId_userId: {
          recipeId,
          userId,
        },
      },
    });

    if (existingRating) {
      const updatedRating = await this.prisma.rating.update({
        where: {
          recipeId_userId: {
            recipeId,
            userId,
          },
        },
        data: createRatingDto,
        include: {
          user: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      });

      return updatedRating;
    } else {
      const newRating = await this.prisma.rating.create({
        data: {
          ...createRatingDto,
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

      return newRating;
    }
  }

  async getRecipeRatings(recipeId: string) {
    const recipe = await this.prisma.recipe.findUnique({
      where: { id: recipeId },
    });

    if (!recipe) {
      throw new NotFoundException('Recipe not found');
    }

    const ratings = await this.prisma.rating.findMany({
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

    const avgRating =
      ratings.length > 0
        ? ratings.reduce((sum, rating) => sum + rating.rating, 0) /
          ratings.length
        : 0;

    return {
      ratings,
      averageRating: Number(avgRating.toFixed(1)),
      totalRatings: ratings.length,
    };
  }
}
