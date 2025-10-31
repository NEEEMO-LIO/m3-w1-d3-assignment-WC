const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');

// GET form
router.get('/', (req, res) => {
  res.render('form', { title: 'Registration Form', errors: [], data: {} });
});

// POST form
router.post(
    '/',
    [
      check('name').isLength({ min: 1 }).withMessage('Please enter a name'),
      check('email').isLength({ min: 1 }).withMessage('Please enter an email'),
    ],
    function (req, res) {
      console.log('req.body =', req.body);  // ← 打印一下
      const errors = validationResult(req);
      if (errors.isEmpty()) {
        return res.send('Thank you for your registration!');
      }
      return res.render('form', {
        title: 'Registration Form',
        errors: errors.array(),
        data: req.body,
      });
    }
  );

module.exports = router;