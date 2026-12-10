import { Authenticatable } from "javel-jcc/Auth/Authenticatable";
import { Hash } from "javel-jcc";

export class User extends Authenticatable {
  static table = "users";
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
