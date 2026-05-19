// const express = require("express");
// const mongoose = require("mongoose");

// const authRoutes = require("./routes/auth");
// const adminRoutes = require("./routes/admin");
// const providerRoutes = require("./routes/provider");
// const userRoutes = require("./routes/user");

// const app = express();
 
// const PORT = 8000;

// // ================= BODY =================
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // ================= CORS FIX ================
// app.use((req, res, next) => {
//   const allowedOrigins = [
//     "http://localhost:3000",// bol na 
//     "http://localhost:3004"
//   ];

//   const origin = req.headers.origin;

//   if (allowedOrigins.includes(origin)) {
//     res.setHeader("Access-Control-Allow-Origin", origin);
//   }

//   res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
//   res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

//   if (req.method === "OPTIONS") {
//     return res.sendStatus(200);
//   }

//   next();
// });

// // ================= ROUTES =================
// app.use("/auth", authRoutes);
// app.use("/admin", adminRoutes);
// app.use("/provider", providerRoutes);
// app.use("/user", userRoutes);

// app.get("/", (req, res) => {
//   res.send("Backend Running 🚀");
// });

// // ================= ERROR HANDLER =================
// app.use((error, req, res, next) => {
//   console.log("ERROR:", error);

//   const status = error.statusCode || 500;
//   const message = error.message || "Something went wrong";

//   res.status(status).json({
//     message,
//     data: error.data || null,
//   });
// });

// // ================= DB =================
// mongoose
//   .connect(
//     "mongodb+srv://jobportal:qwertyuiop@cluster0.5g0g2si.mongodb.net/jobPortal?retryWrites=true&w=majority&appName=Cluster0"
//   )
//   .then(() => {
//     console.log("MongoDB Connected ✅");

//     app.listen(PORT, () => {
//       console.log(`Server running on http://localhost:${PORT} 🚀`);
//     });
//   })
//   .catch((err) => {
//     console.log("DB Error ❌", err);
//   });




const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const adminRoutes = require("./routes/admin");
const providerRoutes = require("./routes/provider");
const userRoutes = require("./routes/user");

const app = express();

// IMPORTANT
const PORT = process.env.PORT || 8000;

// ================= BODY =================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ================= CORS =================
app.use(cors({
  origin: [
    "http://localhost:3000",
    "http://localhost:3004",
    "https://your-frontend-name.onrender.com"
  ],
  credentials: true
}));

// ================= ROUTES =================
app.use("/auth", authRoutes);
app.use("/admin", adminRoutes);
app.use("/provider", providerRoutes);
app.use("/user", userRoutes);

app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});

// ================= ERROR HANDLER =================
app.use((error, req, res, next) => {
  console.log("ERROR:", error);

  const status = error.statusCode || 500;
  const message = error.message || "Something went wrong";

  res.status(status).json({
    message,
    data: error.data || null,// bol na 
    
  });
});

// ================= DB =================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected ✅");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT} 🚀`);
    });
  })
  .catch((err) => {
    console.log("DB Error ❌", err);
  });