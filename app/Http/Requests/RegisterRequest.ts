import { FormRequest } from "javel-jcc";

export class RegisterRequest extends FormRequest {
  authorize(): boolean {
    return true;
  }

  rules() {
    return {
      name: "required",
      email: "required|email|unique:users,email",
      password: "required|min:8|confirmed",
    };
  }
}
