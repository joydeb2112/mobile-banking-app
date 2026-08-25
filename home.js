const validPin = 1234;
const transactionData = []

// functions to get input values
function getInputValueNumber(id) {
  const inputField = document.getElementById(id)
  const inputFieldValue = inputField.value
  const inputFieldValueNumber = parseInt(inputFieldValue)

  return inputFieldValueNumber
}

function getInputValue(id) {
  const inputField = document.getElementById(id)
  const inputFieldValue = inputField.value

  return inputFieldValue
}

// function to get inner text
function getInnerText(id) {
  const element = document.getElementById(id)
  const elementValue = element.innerText
  const elementValueNumber = parseInt(elementValue)

  return elementValueNumber
}

// function set inner text
function setInnerText(value) {
  const availableBalanceElement = document.getElementById("available-balance")
  availableBalanceElement.innerText = value
}

// function to toggle
function handleToggle(id) {
  const forms = document.getElementsByClassName("form")
  for (const form of forms) {
    form.style.display = "none"
  }
  document.getElementById(id).style.display = "block"

}

// function to toggle button
function handleButtonToggle(id) {
  const formBtns = document.getElementsByClassName("form-btn")

  for (const btn of formBtns) {
    btn.classList.remove("border-[#0874F2]", "bg-[#0874F20D]")
    btn.classList.add("border-gray-300")
  }

  document.getElementById(id).classList.remove("border-gray-300")
  document.getElementById(id).classList.add("border-[#0874F2]", "bg-[#0874F20D]")
}

// add money section
document.getElementById("add-money-btn").addEventListener("click", function (e) {
  e.preventDefault()

  const bank = getInputValue("bank")
  const accountNumber = document.getElementById("account-number").value

  const amount = getInputValueNumber("add-amount")

  if (amount <= 0) {
    alert("invalid amount")
    return;
  }

  const pin = getInputValueNumber("add-pin")

  const availableBalance = getInnerText("available-balance")

  if (accountNumber.length < 11) {
    alert("Enter Valid Account Number")
    return;
  }
  if (pin !== validPin) {
    alert("Enter Valid PIN Number")
    return;
  }

  const totalNewAvailableBalance = amount + availableBalance;
  setInnerText(totalNewAvailableBalance)

  const data = {
    name: "Add Money",
    date: new Date().toLocaleTimeString()
  }

  transactionData.push(data)
  console.log(transactionData)

})

// cash out section
document.getElementById("withdraw-btn").addEventListener("click", function (e) {
  e.preventDefault()
  const amount = getInputValueNumber("withdraw-amount")

  const availableBalance = getInnerText("available-balance")

  if (amount <= 0 || amount > availableBalance) {
    alert("invalid amount")
    return;
  }

  const totalNewAvailableBalance = availableBalance - amount;

  setInnerText(totalNewAvailableBalance)
  console.log(totalNewAvailableBalance)


  const data = {
    name: "Cash Out",
    date: new Date().toLocaleTimeString()
  }

  transactionData.push(data)
  console.log(transactionData)
})

document.getElementById("transactions-btn").addEventListener("click", function () {
  const transactionContainer = document.getElementById("transactions-container")
  transactionContainer.innerText = ""

  for (const data of transactionData) {
    const div = document.createElement("div")
    div.innerHTML = `
     <div class="p-3 bg-white rounded-xl flex justify-between items-center mt-3">
                    <div class="flex items-center">
                        <div class="p-3 rounded-full bg-[#f4f5f7]">
                            <img src="./assets/wallet1.png" alt="">
                        </div>
                        <div class="ml-3">
                            <h4>${data.name}</h4>
                            <p>${data.date}</p>
                        </div>
                    </div>
                    <i class="fa-solid fa-ellipsis-vertical"></i>
       </div>
    `
    transactionContainer.appendChild(div)

  }
})

// toggling function 
// add money section
document.getElementById("add-mo-btn").addEventListener("click", function () {
  handleToggle("add-money-section")
  handleButtonToggle("add-mo-btn")

})


// cush out section
document.getElementById("cash-ou-btn").addEventListener("click", function () {
  handleToggle("cash-out-section")
  handleButtonToggle("cash-ou-btn")

})
// transfer money section
document.getElementById("transfer-mo-btn").addEventListener("click", function () {
  handleToggle("transfer-money-section")
  handleButtonToggle("transfer-mo-btn")

})
// get bonus section
document.getElementById("get-bonus-btn").addEventListener("click", function () {
  handleToggle("get-bonus-section")
  handleButtonToggle("get-bonus-btn")

})
//pay bill section
document.getElementById("pay-bill-btn").addEventListener("click", function () {
  handleToggle("pay-bill-section")
  handleButtonToggle("pay-bill-btn")

})
//transactions section
document.getElementById("transactions-btn").addEventListener("click", function () {
  handleToggle("transactions-section")
  handleButtonToggle("transactions-btn")

})