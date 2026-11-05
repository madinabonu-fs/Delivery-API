const jwt = require("jsonwebtoken")

exports.authMiddleware = async (req,res,next) => {
    try {
        if (!req.headers.authorization || !req.headers.authorization.startsWith("Bearer ")) {
            return res.status(401).json({ message: "No token provided, authorization denied!" })
        }

        
        const token = req.headers.authorization.split(" ")[1]

        
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = {
            id: decoded.id,
            role: decoded.role 
        }

        next()
        
    } catch (error) {
        return res.status(401).json({message: "Token is not valid or expired!"})
    }
}
