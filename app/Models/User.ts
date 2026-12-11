import { Authenticatable } from "javel-jcc/Auth/Authenticatable";

export class User extends Authenticatable {
  static table = "users";

  /** Registration may assign these. Privilege columns stay blocked. */
  protected fillable = ["name", "email", "password"];

  protected hidden = ["password"];

  declare id: number;
  declare name: string;
  declare email: string;
  declare password: string;
  declare email_verified_at?: string | null;

  protected casts() {
    return { password: "hashed" };
  }
}
