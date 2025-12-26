const handleData = (req, res) => {
    try {
        const userData = req.body;
        
        if (!userData || Object.keys(userData).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide JSON data in the request body"
            });
        }
        
        if (typeof userData !== 'object') {
            return res.status(400).json({
                success: false,
                message: "Invalid data format. Please send a JSON object"
            });
        }
        
        const responseData = {
            ...userData, 
            receivedAt: new Date().toISOString(),
            processed: true,
            serverId: `SRV-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`
        };
        
        res.json({
            success: true,
            message: "Data received and processed successfully",
            data: responseData,
            status: {
                code: 200,
                message: "OK"
            }
        });
        
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid JSON data",
            error: error.message
        });
    }
};

module.exports = { handleData };