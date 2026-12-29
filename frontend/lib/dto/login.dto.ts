import { IsEmail, IsNotEmpty } from "class-validator";

export class LoginDto {
  @IsEmail({}, { message: "That doesn't look like a valid email" })
  email = "";

  @IsNotEmpty({ message: "Please enter your password" })
  password = "";
}