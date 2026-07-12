import { Type } from "class-transformer";
import { IsOptional, Max, Min } from "class-validator";

export class PaginationQueryDto {
  @Type(() => Number)
  @IsOptional()
  @Min(1)
  page = 1;

  @Type(() => Number)
  @IsOptional()
  @Min(1)
  @Max(100)
  limit = 10;
}