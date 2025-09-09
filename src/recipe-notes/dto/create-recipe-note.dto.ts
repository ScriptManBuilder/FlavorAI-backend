import { IsNotEmpty, IsString } from 'class-validator';

export class CreateRecipeNoteDto {
  @IsString()
  @IsNotEmpty()
  note: string;
}
