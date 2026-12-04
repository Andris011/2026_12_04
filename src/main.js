import "bootstrap/dist/css/bootstrap.min.css"

let adatok = []
URL = "http://localhost:3000/ettermek"


async function getData() {

  const response = await fetch(URL) 

  adatok = await response.json()
  console.log(adatok)

  createTable()
}

function createTable() {
  document.getElementById("page_table").replaceChildren()

  let sum = 0
  let numberOfSales = 0


  for (let elem of adatok) {
    let row = document.createElement("tr")

    let tname = document.createElement("td")
    tname.textContent = elem.termek_neve
    
    let tprice = document.createElement("td")
    tprice.textContent = elem.ar

    let tavailable = document.createElement("td")
    tavailable.textContent = elem.keszleten ? "igen" : "nem" 

    let tsize = document.createElement("td")
    tsize.textContent = elem.meret

    let tsale = document.createElement("td")
    tsale.textContent = elem.akcios ? "akciós" : "nem akciós"

    let tdeletecol = document.createElement("td")
    let tdelete = document.createElement("button")
    tdelete.className = "btn btn-danger"
    tdelete.textContent = "Törlés"
    tdelete.addEventListener("click", async () => {
      await fetch(URL + "/" + elem.id, {
        method: "DELETE"
      })

      getData()
    })

    tdeletecol.appendChild(tdelete)

    row.appendChild(tname)
    row.appendChild(tprice)
    row.appendChild(tavailable)
    row.appendChild(tsize)
    row.appendChild(tsale)
    row.appendChild(tdeletecol)

    page_table.appendChild(row)

    sum += parseFloat(elem.ar)

    if (elem.akcios) numberOfSales++

  }

  document.getElementById("count").textContent = adatok.length + " db rendelhető termék van"
  document.getElementById("sum").textContent = "Termékek összértéke: " + sum + " Ft"
  document.getElementById("average").textContent = "Átlag ár: " + sum / adatok.length + " Ft"
  document.getElementById("numberOfSales").textContent = numberOfSales + " db akció van jelenleg"
}

async function getDataFromForm(event) {
  event.preventDefault();

  let pname = document.getElementById("pname").value;
  let price = document.getElementById("price").valueAsNumber;
  let available = document.getElementById("available").checked;
  let size = document.getElementById("size").value;
  let sale = document.getElementById("sale").checked;

  if (pname && !Number.isNaN(price) && size) {
    await fetch(URL, {
      method: "POST",
      headers: {
        "content-type": "application/json"
      },
      body: JSON.stringify(
        {
            "termek_neve": pname,
            "ar": price,
            "keszleten": available,
            "meret": size,
            "akcios": sale
        }) 
    })
  }
  else {
    alert("Minden adat megfelelő kitöltése kötelező! <3")
  }

  getData();
  event.target.reset()
}

function init() {
  getData()
  document.addEventListener("submit", getDataFromForm)
}

document.addEventListener("DOMContentLoaded", init);
