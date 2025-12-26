const getHome = (req, res) => {
    res.json({
        success: true,
        message: "Welcome to Express.js MVC Server",
        data: {
            description: "A backend server following MVC pattern",
            endpoints: [
                { method: "GET", path: "/api/", description: "Home - Welcome message" },
                { method: "GET", path: "/api/about", description: "About - Server information" },
                { method: "GET", path: "/api/contact", description: "Contact - Contact details" },
                { method: "GET", path: "/api/dynamic", description: "Dynamic - Time and greeting" },
                { method: "POST", path: "/api/data", description: "Data - JSON input/output" }
            ],
            timestamp: new Date().toISOString()
        }
    });
};

module.exports = { getHome };