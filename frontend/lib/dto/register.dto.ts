import { IsEmail, IsNotEmpty, MinLength } from "class-validator";

export class RegisterDto {
  @IsNotEmpty({ message: "Please tell us your full name" })
  @MinLength(2, { message: "Name must be at least 2 characters" })
  fullName = "";

  @IsEmail({}, { message: "That doesn't look like a valid email" })
  email = "";

  @IsNotEmpty({ message: "Choose a password" })
  @MinLength(6, { message: "Password needs at least 6 characters" })
  password = "";
}