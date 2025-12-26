const getContact = (req, res) => {
    res.json({
        success: true,
        message: "Contact Information",
        data: {
            email: "contact@example.com",
            phone: "+1 (234) 567-8900",
            address: "123 Main Street, City, Country",
            supportHours: "Monday to Friday, 9:00 AM - 6:00 PM",
            social: {
                twitter: "@example",
                github: "example",
                linkedin: "example-profile"
            }
        }
    });
};

module.exports = { getContact };