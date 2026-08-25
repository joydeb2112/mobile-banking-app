// loginBtn functionality
document.getElementById("loginBtn").addEventListener("click", function (e) {
   e.preventDefault()
   const mobileNumber = 98765432100;
   const pinNumber = 9876;

   const mobileNumberValue = document.getElementById("mobile-number").value
   const mobileNumberValueConverted = parseInt(mobileNumberValue)

   const pinNumberValue = document.getElementById("pin-number").value
   const pinNumberValueConverted = parseInt(pinNumberValue)


   if (mobileNumberValueConverted === mobileNumber && pinNumberValueConverted === pinNumber) {
      window.location.href = "./home.html"
   } else {
      alert("Invalid Number")
   }
})
