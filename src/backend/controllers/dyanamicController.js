const getDynamicData = (req, res) => {
    const currentTime = new Date();
    const hour = currentTime.getHours();
    
    let greeting;
    if (hour < 12) {
        greeting = "Good Morning!";
    } else if (hour < 18) {
        greeting = "Good Afternoon!";
    } else {
        greeting = "Good Evening!";
    }
    
    res.json({
        success: true,
        message: "Dynamic data retrieved successfully",
        data: {
            greeting: greeting,
            timestamp: currentTime.toISOString(),
            serverTime: currentTime.toLocaleTimeString(),
            serverDate: currentTime.toLocaleDateString(),
            dayOfWeek: currentTime.toLocaleDateString('en-US', { weekday: 'long' }),
            hour: currentTime.getHours(),
            minute: currentTime.getMinutes(),
            second: currentTime.getSeconds(),
            randomNumber: Math.floor(Math.random() * 100) + 1
        }
    });
};

module.exports = { getDynamicData };