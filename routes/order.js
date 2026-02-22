
const express = require('express');
const router = express.Router();

const HARGA_DASAR_DONAT = 10000;
const HARGA_PER_TOPING = 2000;

// Display order form
router.get('/', (req, res) => {
  res.render('order', { error: null }); // Pass null error initially
});

// Handle order submission
router.post('/', (req, res) => {
  const { rasa, toping, quantity } = req.body;

  // Validation: Check if at least one flavor or topping is selected
  if (!rasa && !toping) {
    return res.render('order', { 
      error: 'Harap pilih setidaknya satu rasa atau satu toping untuk melanjutkan pesanan.' 
    });
  }

  // Read the quantity from the form, default to 1 if not provided
  const jumlah = parseInt(quantity) || 1;

  let jumlahToping = 0;
  if (toping) {
    // Ensure toping is always an array
    const topingArray = Array.isArray(toping) ? toping : [toping];
    jumlahToping = topingArray.length;
  }
  
  // Calculate total price based on quantity and toppings
  const totalHarga = (jumlah * HARGA_DASAR_DONAT) + (jumlah * jumlahToping * HARGA_PER_TOPING);

  // Construct the order summary message
  let pesanan = `Pesanan Anda diterima! ${jumlah} donat`;
  if (rasa) {
    const rasaArray = Array.isArray(rasa) ? rasa : [rasa];
    pesanan += ` dengan rasa ${rasaArray.join(', ')}`;
  }
  if (toping) {
    const topingArray = Array.isArray(toping) ? toping : [toping];
    pesanan += ` dan toping ${topingArray.join(', ')}`;
  }
  pesanan += '.';

  const formatRupiah = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  });

  res.render('success', { 
    pesanan: pesanan, 
    total: `Total Harga: ${formatRupiah.format(totalHarga)}`
  });
});

module.exports = router;
