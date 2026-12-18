import * as controller from "../controllers/lessons.mjs";
export const routes = {
  "POST /api/v1/lessons": [controller.create, true],
  "PATCH /api/v1/lessons": [controller.change, false],
};
