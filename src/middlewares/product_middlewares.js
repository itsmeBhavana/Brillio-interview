import BadRequest from "../errors/bad_request_error";
const errorResponse = require("../utils/error_response");

function createProductValidator(req, res, next) {
  if (!req.body.title) {
    return res
      .status(400)
      .json(errorResponse("BAD_REQUEST", new BadRequest("Title")));
  }

  if (!req.body.category) {
    return res
      .status(400)
      .json(
        errorResponse("BAD_REQUEST", new BadRequest("Category"))
      );
  }

  if (!req.body.author) {
    return res
      .status(400)
      .json(errorResponse("BAD_REQUEST", new BadRequest("Author")));
  }

  next();
}

export default { createProductValidator };
