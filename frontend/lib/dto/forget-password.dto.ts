import { IsEmail } from "class-validator";

export class ForgetPasswordDto {
  @IsEmail({}, { message: "That doesn't look like a valid email" })
  email = "";
}