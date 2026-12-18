import * as controller from "../controllers/courses.mjs";
export const routes = { "POST /api/v1/courses": [controller.create, true] };
