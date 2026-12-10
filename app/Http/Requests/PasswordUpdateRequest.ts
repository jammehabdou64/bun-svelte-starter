import { FormRequest } from "javel-jcc";

export class PasswordUpdateRequest extends FormRequest {
  authorize(): boolean {
    return true;
  }

  rules() {
    return {
      current_password: "required",
      password: "required|min:8|confirmed",
    };
  }
}
