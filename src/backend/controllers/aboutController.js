const getAbout = (req, res) => {
    res.json({
        success: true,
        message: "About Express.js MVC Server",
        data: {
            description: "A simple Express.js backend server following MVC architecture pattern",
            version: "1.0.0",
            author: "Student Developer",
            purpose: "Learning Express.js with MVC pattern",
            technologies: ["Express.js", "Node.js", "MVC Pattern"],
            features: [
                "MVC Architecture",
                "JSON Request/Response Handling",
                "RESTful API Endpoints",
                "Error Handling",
                "CORS Support"
            ]
        }
    });
};

module.exports = { getAbout };