export function registerSearchApi(app) {
  app.post("/api/search", (req, res) => {
    res.status(503).json({
      maintenance: true,
      message: "Search currently under maintenance. Please check back later."
    });
  });

  console.log("Search maintenance mode enabled.");
}
