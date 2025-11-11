function errorResponse(reason, error) {
  return {
    success: false,
    data: {},
    message: reason,
    error: error,
  };
}

export default errorResponse;
