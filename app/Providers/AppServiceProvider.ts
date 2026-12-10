import { ServiceProvider } from "javel-jcc";

export class AppServiceProvider extends ServiceProvider {
  async register(): Promise<void> {}

  async boot(): Promise<void> {}
}
