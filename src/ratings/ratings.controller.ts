import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateRatingDto } from './dto/create-rating.dto';
import { RatingsService } from './ratings.service';

@Controller('recipes/:recipeId/ratings')
export class RatingsController {
  constructor(private readonly ratingsService: RatingsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  rateRecipe(
    @Param('recipeId') recipeId: string,
    @Body() createRatingDto: CreateRatingDto,
    @Request() req,
  ) {
    return this.ratingsService.rateRecipe(
      recipeId,
      req.user.id,
      createRatingDto,
    );
  }

  @Get()
  getRecipeRatings(@Param('recipeId') recipeId: string) {
    return this.ratingsService.getRecipeRatings(recipeId);
  }
}
