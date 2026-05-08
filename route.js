const express = require('express');
const usercontroller=require('./controller/usercontroller');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: "Hello World!" });
});

router.get('/about', (req, res) => {
  res.json({ message: "About Us" });
});


router.post('/findsum', (req, res) => {
  const { num1, num2 } = req.body;
  const sum = num1 + num2;
  res.json({ "Sum of Two  Numbers is": sum });
})

// router.get('/fetch_user', (req, res) => {
//     db.query('SELECT * FROM users', (err, results) => {
//         if (err) {
//             console.error('Error fetching users:', err);
//             res.status(500).json({ error: 'Internal Server Error' });
//             return;
//         }
//         res.json(results);
//     });
// });

router.get('/fetch_user', usercontroller.finduser); 

module.exports = router;