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

  for (let elem of adatok) {
    let row = document.createElement("tr")

    let tname = document.createElement("td")
    tname.textContent = elem.termek_neve
    
    let tprice = document.createElement("td")
    tprice.textContent = elem.ar

    let tavailible = document.createElement("td")
    tavailible.textContent = elem.keszleten ? "igen" : "nem" 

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
    row.appendChild(tavailible)
    row.appendChild(tsize)
    row.appendChild(tsale)
    row.appendChild(tdeletecol)

    page_table.appendChild(row)

  }
}


function init() {
  getData()
}

document.addEventListener("DOMContentLoaded", init);
