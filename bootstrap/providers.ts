import { AegisServiceProvider } from "@Providers/AegisServiceProvider";
import { AppServiceProvider } from "@Providers/AppServiceProvider";
import { RouteServiceProvider } from "@Providers/RouteServiceProvider";

export const providers = [
  //
  AppServiceProvider,
  RouteServiceProvider,
  AegisServiceProvider,
];
