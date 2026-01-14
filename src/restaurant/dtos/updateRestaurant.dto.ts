import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import {
  IsArray,
  IsBoolean,
  IsEmail,
  IsInt,
  IsNumber,
  IsString,
  ValidateNested,
} from "class-validator";

export class CreateContactDto {
  @IsString()
  @ApiProperty({ example: "+1-868-555-1234" })
  phone: string;

  @IsEmail()
  @ApiProperty({ example: "contact@restaurant.com" })
  email: string;
}

export class CreateAddressDto {
  @IsString()
  @ApiProperty({ example: "123 Main Street" })
  street: string;

  @IsString()
  @ApiProperty({ example: "Beez" })
  city: string;

  @IsString()
  @ApiProperty({ example: "Lahore" })
  state: string;

  @IsString()
  @ApiProperty({ example: "Pakistan" })
  country: string;

  @IsString()
  @ApiProperty({ example: "00000" })
  postalCode: string;
}

export class CreateLocationDto {
  @IsNumber()
  @ApiProperty({ example: 10.6918 })
  latitude: number;

  @IsNumber()
  @ApiProperty({ example: -61.2225 })
  longitude: number;
}

export class UpdateRestaurantDto {
  @IsString()
  @ApiProperty({ example: "John Doe Restaurant" })
  name: string;

  @IsArray()
  @ApiProperty({ example: ["Pakistani", "Indian"] })
  cuisuine?: string[];

  @IsNumber()
  @ApiProperty({ example: 4.5 })
  rating?: number;

  @IsInt()
  @ApiProperty({ example: 120 })
  reviewsCount?: number;

  @IsString()
  @ApiProperty({ example: "$$" })
  priceRange?: string;

  @ValidateNested()
  @Type(() => CreateContactDto)
  @ApiProperty({ type: CreateContactDto })
  contact?: CreateContactDto;

  @ValidateNested()
  @Type(() => CreateAddressDto)
  @ApiProperty({ type: CreateAddressDto })
  address?: CreateAddressDto;

  @ValidateNested()
  @Type(() => CreateLocationDto)
  @ApiProperty({ type: CreateLocationDto })
  location?: CreateLocationDto;

  @IsBoolean({ message: "Please provide a value that is true/false" })
  @ApiProperty({ example: true })
  isOpen?: boolean;
}
