import { check } from "../../core/security.mjs";
import * as service from "../../modules/documents/service.mjs";
export const toolName = "search_documents";
export function execute(user, name, args) {
  check(
    name === toolName &&
      args &&
      typeof args === "object" &&
      !Array.isArray(args) &&
      Object.keys(args).length === 0,
    400,
    "Unsupported tool or arguments",
  );
  return (query) => {
    return service.search(user, query);
  };
}
