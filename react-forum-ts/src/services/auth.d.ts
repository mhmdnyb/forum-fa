import type { Dispatch, SetStateAction } from "react";

declare function auth(
  setUser: Dispatch<SetStateAction<boolean | "pending">>,
): void;

export default auth;
