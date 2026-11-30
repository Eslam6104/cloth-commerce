 const ErrorHandler = (err, req, res, next) =>{
    const statusCode = err.statusCode || 500;
    const msg =err.message || "Internal Server Error";
    return res.status(statusCode).json({
        success:false,
        statusCode,
        msg
    })
}
export default ErrorHandler;