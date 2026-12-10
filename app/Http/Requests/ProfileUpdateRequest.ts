import { Auth, FormRequest } from "javel-jcc";

export class ProfileUpdateRequest extends FormRequest {
  authorize(): boolean {
    return true;
  }

  async rules() {
    const user = await Auth.user(this);
    const id = user?.getAuthIdentifier() ?? "0";
    return {
      name: "required",
      email: `required|email|unique:users,email,${id},id`,
    };
  }
}
