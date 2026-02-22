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
  const { rasa, toping } = req.body;

  // Validation: Check if at least one flavor or topping is selected
  if (!rasa && !toping) {
    return res.render('order', { 
      error: 'Harap pilih setidaknya satu rasa atau satu toping untuk melanjutkan pesanan.' 
    });
  }

  const jumlah = 1; // Assuming quantity is 1 for now

  let jumlahToping = 0;
  if (toping) {
    jumlahToping = Array.isArray(toping) ? toping.length : 1;
  }

  const totalHarga = (jumlah * HARGA_DASAR_DONAT) + (jumlah * jumlahToping * HARGA_PER_TOPING);

  // Construct the order summary message
  let pesanan = `Pesanan Anda diterima! ${jumlah} donat`;
  if (rasa) {
    pesanan += ` dengan rasa ${Array.isArray(rasa) ? rasa.join(', ') : rasa}`;
  }
  if (toping) {
    pesanan += ` dan toping ${Array.isArray(toping) ? toping.join(', ') : toping}`;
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
