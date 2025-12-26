const express = require('express');
const router = express.Router();

const homeController = require('../controllers/homeController');
const aboutController = require('../controllers/aboutController');
const contactController = require('../controllers/contactController');
const dynamicController = require('../controllers/dynamicController');
const dataController = require('../controllers/dataController');

router.get('/', homeController.getHome);           
router.get('/about', aboutController.getAbout);    
router.get('/contact', contactController.getContact);
router.get('/dynamic', dynamicController.getDynamicData); 
router.post('/data', dataController.handleData);   
module.exports = router;