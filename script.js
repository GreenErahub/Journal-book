// -------------------------
// TRADES JOURNAL + BALANCE
// -------------------------
let trades = JSON.parse(localStorage.getItem('trades') || "[]");

// Render journal table
function renderTrades(){
  const tbody = document.querySelector("#tradeTable tbody");
  if(!tbody) return;

  tbody.innerHTML = "";
  const startBalance = parseFloat(localStorage.getItem("startingBalance") || "1000");
  let cumulative = startBalance;

  trades.forEach((t,i)=>{
    const pnl = ((t.type==="Buy")?(t.exit-t.entry):(t.entry-t.exit))*t.size*100;
    cumulative += pnl;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${i+1}</td>
      <td>${t.date}</td>
      <td>${t.symbol}</td>
      <td>${t.type}</td>
      <td>${t.size}</td>
      <td>${t.entry}</td>
      <td>${t.exit}</td>
      <td>${pnl.toFixed(2)}</td>
      <td>${cumulative.toFixed(2)}</td>
      <td>${t.note}</td>
      <td><button class="delete" onclick="deleteTrade(${i})">Del</button></td>
    `;
    tbody.appendChild(row);
  });
}

// Add new trade
function addTrade(){
  const date = document.getElementById("tradeDate").value;
  const symbol = document.getElementById("symbol").value.toUpperCase();
  const type = document.getElementById("type").value;
  const size = parseFloat(document.getElementById("size").value);
  const entry = parseFloat(document.getElementById("entry").value);
  const exit = parseFloat(document.getElementById("exit").value);
  const note = document.getElementById("note").value;

  if(!date || !symbol || !size || !entry || !exit){
    alert("Please fill all fields!");
    return;
  }

  trades.push({date,symbol,type,size,entry,exit,note});
  localStorage.setItem("trades", JSON.stringify(trades));
  renderTrades();

  document.getElementById("tradeDate").value="";
  document.getElementById("symbol").value="";
  document.getElementById("size").value="";
  document.getElementById("entry").value="";
  document.getElementById("exit").value="";
  document.getElementById("note").value="";
}

// Delete trade
function deleteTrade(index){
  if(confirm("Delete this trade?")){
    trades.splice(index,1);
    localStorage.setItem("trades", JSON.stringify(trades));
    renderTrades();
  }
}

// Initial render
renderTrades();