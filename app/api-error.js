const ApiError = require("./app/api-error");
const app = express();
app.use("/api/contacts", contactsRouter);
app.use((req, res, next) => {
  return next(new ApiError(404, "Resource not found"));
});
app.use((err, req, res, next) => {
  return res.status(error.statusCode || 500).json({
message: error.message || "Internal Server Error",
});
});
class ApiError extends Error {
  constructor(statusCode, message) {
    super();
    this.statusCode = statusCode;
    this.message = message;
  }
}

module.exports = ApiError;