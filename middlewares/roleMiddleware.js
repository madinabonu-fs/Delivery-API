exports.roleMiddleware = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized,user data missing!" })
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ 
                message: `Access denied! Your role (${req.user.role}) is not allowed to access this resource.` 
            })
        }

        next()
    }
}
