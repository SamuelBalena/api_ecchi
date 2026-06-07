function successResponse(res, statusCode, message, data = null) {
  const response = {
    status: "success",
    message
  };

  if (data !== null) {
    response.data = data;
  }

  return res.status(statusCode).json(response);
}

function errorResponse(res, statusCode, message) {
  return res.status(statusCode).json({
    status: "error",
    message
  });
}

module.exports = {
  successResponse,
  errorResponse
};
