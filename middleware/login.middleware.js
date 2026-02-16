import jwt from "jsonwebtoken";

const protect = (req, res, next) => {
    console.log(req.headers);
  const token = req.headers.authorization; // handle Bearer token

  if (!token) {
    return res.status(401).json({ message: "Not authorized" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // use env secret
    req.user = decoded; // attach user info to request
    next(); // allow next middleware/controller
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

export default protect;
