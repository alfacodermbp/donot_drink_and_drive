# 💳 STRIPE TEST CARDS REFERENCE

## 🎯 Quick Reference

Use these test cards in your "Add Card" modal to test different scenarios.

---

## ✅ SUCCESSFUL CARDS

### Visa
```
Card Number: 4242 4242 4242 4242
Brand: Visa
Expiry: Any future date (e.g., 12/25)
CVC: Any 3 digits (e.g., 123)
```
- ✅ Always succeeds
- ✅ Best for basic testing
- ✅ Shows blue gradient in your UI

### Visa (Debit)
```
Card Number: 4000 0566 5566 5556
Brand: Visa (Debit)
Expiry: Any future date
CVC: Any 3 digits
```
- ✅ Succeeds
- ✅ Marked as debit card

### Mastercard
```
Card Number: 5555 5555 5555 4444
Brand: Mastercard
Expiry: Any future date
CVC: Any 3 digits
```
- ✅ Always succeeds
- ✅ Shows red/orange gradient in your UI
- ✅ Good for testing multiple brands

### Mastercard (2-series)
```
Card Number: 2223 0031 2200 3222
Brand: Mastercard
Expiry: Any future date
CVC: Any 3 digits
```
- ✅ Succeeds
- ✅ Tests newer 2-series Mastercard BIN

### Mastercard (Debit)
```
Card Number: 5200 8282 8282 8210
Brand: Mastercard (Debit)
Expiry: Any future date
CVC: Any 3 digits
```
- ✅ Succeeds
- ✅ Marked as debit

### American Express
```
Card Number: 3782 822463 10005
Brand: American Express
Expiry: Any future date
CVC: Any 4 digits (e.g., 1234)
```
- ✅ Always succeeds
- ✅ Shows blue Amex gradient in your UI
- ✅ Note: 15 digits + 4-digit CVC

### American Express (Alternative)
```
Card Number: 3714 496353 98431
Brand: American Express
Expiry: Any future date
CVC: Any 4 digits
```
- ✅ Succeeds

### Discover
```
Card Number: 6011 1111 1111 1117
Brand: Discover
Expiry: Any future date
CVC: Any 3 digits
```
- ✅ Always succeeds
- ✅ Shows orange gradient in your UI

### Discover (Alternative)
```
Card Number: 6011 0009 9013 9424
Brand: Discover
Expiry: Any future date
CVC: Any 3 digits
```
- ✅ Succeeds

### Diners Club
```
Card Number: 3056 9309 0259 04
Brand: Diners Club
Expiry: Any future date
CVC: Any 3 digits
```
- ✅ Succeeds
- ⚠️ Shows default gradient (not in BRAND_COLORS)

### JCB
```
Card Number: 3566 0020 2036 0505
Brand: JCB
Expiry: Any future date
CVC: Any 3 digits
```
- ✅ Succeeds
- ⚠️ Shows default gradient

---

## ❌ ERROR CARDS (For Testing Error Handling)

### Generic Decline
```
Card Number: 4000 0000 0000 0002
Brand: Visa
Result: Card declined
```
- ❌ Payment will be declined
- Good for testing error messages

### Insufficient Funds
```
Card Number: 4000 0000 0000 9995
Brand: Visa
Result: Insufficient funds
```
- ❌ Declined due to insufficient funds

### Lost Card
```
Card Number: 4000 0000 0000 9987
Brand: Visa
Result: Card lost
```
- ❌ Declined (lost card)

### Stolen Card
```
Card Number: 4000 0000 0000 9979
Brand: Visa
Result: Card stolen
```
- ❌ Declined (stolen card)

### Expired Card
```
Card Number: 4000 0000 0000 0069
Brand: Visa
Result: Expired card
```
- ❌ Declined (expired)
- ⚠️ Must use expired date (e.g., 12/20)

### Invalid CVC
```
Card Number: 4000 0000 0000 0127
Brand: Visa
CVC: Any value
Result: Incorrect CVC
```
- ❌ CVC check fails

### Processing Error
```
Card Number: 4000 0000 0000 0119
Brand: Visa
Result: Processing error
```
- ❌ Generic processing error

---

## 🔐 3D SECURE / SCA CARDS

### 3D Secure Required
```
Card Number: 4000 0027 6000 3184
Brand: Visa
Result: Requires authentication
```
- ⚠️ Will trigger 3D Secure popup
- Good for testing SCA flow

### 3D Secure (Optional)
```
Card Number: 4000 0025 0000 3155
Brand: Visa
Result: 3D Secure optional
```
- ⚠️ May or may not require auth

---

## 🌍 INTERNATIONAL CARDS

### UK Visa
```
Card Number: 4000 0082 6000 0000
Brand: Visa
Country: UK
```

### Brazil Visa
```
Card Number: 4000 0007 6000 0016
Brand: Visa
Country: Brazil
```

### Mexico Visa
```
Card Number: 4000 0048 4000 0008
Brand: Visa
Country: Mexico
```

---

## 🧪 TESTING SCENARIOS

### Scenario 1: Test Multiple Brands
```
1. Add Visa: 4242 4242 4242 4242
2. Add Mastercard: 5555 5555 5555 4444
3. Add Amex: 3782 822463 10005
4. Verify all show different gradient colors
```

### Scenario 2: Test Default Card Flow
```
1. Add Visa: 4242 4242 4242 4242 (set as default)
2. Add Mastercard: 5555 5555 5555 4444 (not default)
3. Set Mastercard as default
4. Verify badge moves
```

### Scenario 3: Test Error Handling
```
1. Try to add declined card: 4000 0000 0000 0002
2. Verify error message shows
3. Try valid card: 4242 4242 4242 4242
4. Verify success
```

### Scenario 4: Test Card Removal
```
1. Add 3 different cards
2. Remove middle card
3. Verify grid reflows correctly
```

---

## 📝 CARDHOLDER NAME EXAMPLES

Use realistic names for testing:
```
JOHN DOE
JANE SMITH
ROBERT JOHNSON
MARIA GARCIA
DAVID BROWN
SARAH WILSON
```

Or fun ones:
```
TONY STARK
BRUCE WAYNE
PETER PARKER
DIANA PRINCE
```

---

## 🎯 EXPIRY DATE TIPS

**Valid Dates** (current year + future):
- 01/25, 02/25, 03/25, ..., 12/25
- 01/26, 02/26, ..., 12/30

**Invalid Dates** (for testing):
- 12/20 (past)
- 13/25 (invalid month)
- 00/25 (invalid month)

---

## 🔒 SECURITY NOTES

1. **Never use real card numbers in test mode**
2. These cards only work in Stripe test mode
3. Test keys start with `sk_test_` and `pk_test_`
4. Production keys start with `sk_live_` and `pk_live_`
5. Stripe automatically prevents test cards in live mode

---

## 🚀 Quick Test Flow

### 1. Add First Card (Successful):
```
Name: JOHN DOE
Card: 4242 4242 4242 4242
Expiry: 12/25
CVC: 123
Set as Default: ✅
Expected: Card added, blue Visa gradient, default badge
```

### 2. Add Second Card (Different Brand):
```
Name: JANE SMITH
Card: 5555 5555 5555 4444
Expiry: 08/26
CVC: 456
Set as Default: ❌
Expected: Card added, red/orange Mastercard gradient, no badge
```

### 3. Try Error Card:
```
Name: TEST ERROR
Card: 4000 0000 0000 0002
Expiry: 12/25
CVC: 123
Expected: "Your card was declined" error
```

### 4. Set Second as Default:
```
Action: Hover second card → Click "Set Default"
Expected: Badge moves from Visa to Mastercard
```

### 5. Remove First Card:
```
Action: Hover Visa card → Click "Remove" → Confirm
Expected: Visa card disappears, only Mastercard remains
```

---

## 📚 More Resources

- **Stripe Testing Docs**: https://stripe.com/docs/testing
- **Payment Methods**: https://stripe.com/docs/payments/payment-methods
- **Error Codes**: https://stripe.com/docs/error-codes

---

## ✅ Testing Checklist

Use this checklist while testing:

- [ ] Tested Visa card (4242...)
- [ ] Tested Mastercard (5555...)
- [ ] Tested Amex (3782...)
- [ ] Tested declined card (4000...0002)
- [ ] Verified brand colors show correctly
- [ ] Verified cardholder names display
- [ ] Verified expiry dates show
- [ ] Verified default badge logic
- [ ] Verified remove functionality
- [ ] Verified set default functionality

---

## 🎉 You're All Set!

Now you can thoroughly test your premium Saved Cards section with confidence. Every card type, every error scenario, every edge case covered.

**Happy Testing! 🚀**
