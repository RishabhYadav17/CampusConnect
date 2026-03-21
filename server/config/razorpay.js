const Razorpay = require("razorpay");

// Lazy loader — only instantiates when payment routes are actually called.
// Prevents crash on startup when dummy keys are in .env
let _instance = null;

const getRazorpay = () => {
  if (!_instance) {
    const keyId     = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (
      !keyId     || keyId     === "rzp_test_dummy" ||
      !keySecret || keySecret === "dummy_secret"
    ) {
      throw new Error(
        "Razorpay keys not configured. Add real RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to your .env file."
      );
    }
    _instance = new Razorpay({ key_id: keyId, key_secret: keySecret });
  }
  return _instance;
};

module.exports = getRazorpay;