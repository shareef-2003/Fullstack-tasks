const notFound = (req, res, next) => {
  res.status(404);
  next(new Error(`المسار غير موجود: ${req.originalUrl}`));
};

const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  let message = err.message || 'حدث خطأ غير متوقع في الخادم';

  if (err.name === 'CastError') {
    statusCode = 400;
    message = 'المعرف (ID) غير صالح';
  }

  res.status(statusCode).json({ message });
};

module.exports = { notFound, errorHandler };