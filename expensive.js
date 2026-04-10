let expenses = [
  { reason: 'food', amount: 1500, time: new Date().toLocaleTimeString() },
  { reason: 'transport', amount: 800, time: new Date().toLocaleTimeString() },
];

const input = document.querySelector('#input');
const input2 = document.querySelector('#input2');
const showBal = document.querySelector('.showBal');
const addbtn = document.querySelector('.addbtn');

let totalBal = 7000;
let labels = expenses.map(item => `${item.reason} (${item.time})`);
let data = expenses.map(item => item.amount);

const ctx = document.getElementById("expenseChart").getContext("2d");

const myChart = new Chart(ctx, {
  type: "bar",
  data: {
    labels: labels,
    datasets: [{
      label: "Amount Spent",
      data: data,
      backgroundColor: [
        "rgba(255, 99, 132, 0.2)",
        "rgba(54, 162, 235, 0.2)",
        "rgba(255, 206, 86, 0.2)",
      ]
    }]
  },
  options: {
    scales: {
      y: {
        beginAtZero: true
      }
    }
  }
});

addbtn.addEventListener('click', () => {
  let timer = new Date().toLocaleTimeString();

  let action = document.querySelector('#options').value;
  let amount = Number(input.value);
  let reason = input2.value.trim();

  if (amount === 0 || reason === '') {
    alert('Please fill in all fields');
    return;
  }

  if (action === 'add') {
    totalBal += amount;
  } else {
    totalBal -= amount;
  }

  expenses.push({
    reason: reason,
    amount: amount,
    time: timer
  });

  labels.push(`${reason} (${timer})`);
  data.push(amount);

  myChart.update();

  let li = document.createElement('li');
  li.textContent = `Amount: ${amount} Rs., Reason: ${reason}, Time: ${timer}`;
  document.querySelector('#ul').appendChild(li);

  showBal.textContent = `Total Balance: ${totalBal} Rs.`;

  input.value = '';
  input2.value = '';
});