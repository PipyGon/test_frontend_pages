function addRow(){
    var table = document.getElementById("table01");
    var lenth = table.rows.lenth;
    var newRow = table.insertRow(lenth);
    var nameCol = newRow.insertCell(0);
    var contractMethodCol = newRow.insertCell(1);
    var optionsCol = newRow.insertCell(2);

    nameCol.innerHTML = 'Test Name';
    contractMethodCol.innerHTML = '112233445566';
    optionsCol.innerHTML = '<button onclick="editRow(this)">Change</button><button onclick="deleteRow(this)">Delete</button>';
}

function addRowWithPromot(){
    
    var table = document.getElementById("table01");
    var lenth = table.rows.lenth;
    var newRow = table.insertRow(lenth);
    var nameCol = newRow.insertCell(0);
    var contractMethodCol = newRow.insertCell(1);
    var optionsCol = newRow.insertCell(2);

    nameCol.innerHTML = prompt("Input new name");
    contractMethodCol.innerHTML = prompt("Input new contract method");
    optionsCol.innerHTML = '<button onclick="editRow(this)">Change</button><button onclick="deleteRow(this)">Delete</button>';
}

function deleteRow(button){
    var row = button.parentNode.parentNode;
    row.parentNode.removeChild(row);

}

function editRow(button){
    // console.log(button);
    var row = button.parentNode.parentNode;
    var name = row.cells[0];
    var contract = row.cells[1];
    
    name.innerHTML = prompt("Input new name");
    contract.innerHTML = prompt("Input new contract method");
}