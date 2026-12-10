import { FormRequest } from "javel-jcc";

export class ResetPasswordRequest extends FormRequest {
  authorize(): boolean {
    return true;
  }

  rules() {
    return {
      token: "required",
      email: "required|email",
      password: "required|min:8|confirmed",
    };
  }
}
