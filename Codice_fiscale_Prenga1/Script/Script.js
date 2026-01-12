let codiceFiscale = "";

function calcolaCodiceFiscale() {

    codiceFiscale = ""; 
    document.getElementById("risultato").innerHTML = "Codice fiscale calcolato: "; // reset output

    let cognome = document.getElementById("cognome").value; // cognome inserito
    let nome = document.getElementById("nome").value; // nome inserito
    let sesso = document.getElementById("sesso").value; // sesso selezionato
    let dataNascita = document.getElementById("dataNascita").value; // data di nascita

    codiceFiscale += calcolaCognome(cognome); // aggiunge parte cognome
    codiceFiscale += calcolaNome(nome); // aggiunge parte nome
    codiceFiscale += calcolaData(dataNascita, sesso); // aggiunge data e sesso

    caricaComune(document.getElementById("fileComuni")); // aggiunge codice comune
}

function calcolaCognome(cognome) {

    let risultato = ""; 
    let contatore = 0; 

    for (let i = 0; i < cognome.length; i++) { // ciclo sulle lettere

        let lettera = cognome[i].toUpperCase();

        if (!"AEIOU".includes(lettera)) { // controlla se è consonante
            risultato += lettera; // aggiunge consonante
            contatore++;
        }

        if (contatore === 3) break; // ferma dopo 3 consonanti
    }

    return risultato; // ritorna risultato
}

function calcolaNome(nome) {

    let consonanti = []; // array consonanti

    for (let i = 0; i < nome.length; i++) { 
        let lettera = nome[i].toUpperCase(); // lettera maiuscola
        if (!"AEIOU".includes(lettera)) { // se consonante
            consonanti.push(lettera); // salva consonante
        }
    }

    if (consonanti.length >= 4) { // se >= 4 consonanti
        return consonanti[0] + consonanti[2] + consonanti[3]; // regola codice fiscale
    }

    return consonanti[0] + consonanti[1] + consonanti[2]; 
}

function calcolaData(data, sesso) {

    let risultato = ""; // stringa risultato

    risultato += data.slice(2, 4); // prende anno (2 cifre)

    let mese = data.slice(5, 7); // prende mese
    let lettereMese = { // associa mesi a lettere
        "01": "A", "02": "B", "03": "C", "04": "D",
        "05": "E", "06": "H", "07": "L", "08": "M",
        "09": "P", "10": "R", "11": "S", "12": "T"
    };

    risultato += lettereMese[mese]; // aggiunge lettera del mese

    let giorno = parseInt(data.slice(8, 10)); // prende giorno

    if (sesso === "F") { // se femmina
        risultato += giorno + 40; // aggiunge 40
    } 
    else if (sesso === "M") { // se maschio
        risultato += (giorno < 10) ? "0" + giorno : giorno; // formato giorno
    } 
    else {
        return "Errore"; // errore sesso
    }

    return risultato;
}

function caricaComune(input) {

    let comuneInserito = document.getElementById("comuneNascita").value.toUpperCase(); // comune inserito
    let file = input.files[0]; // file selezionato

    if (!file) return; // se file assente esce

    let reader = new FileReader(); // lettore file

    reader.onload = function () { // quando file è letto

        let righe = reader.result.split("\n"); // divide righe file
        let trovato = false; // indica se comune trovato

        for (let i = 0; i < righe.length; i++) { 
            let parti = righe[i].split(";"); // separa nome e codice
            let nomeComune = parti[0].toUpperCase(); 

            if (nomeComune === comuneInserito) { 
                codiceFiscale += parti[1].trim(); // aggiunge codice comune
                trovato = true; // comune trovato
                break;
            }
        }

        if (!trovato) { // se comune non trovato
            document.getElementById("risultato").innerHTML = "Errore: comune non trovato";
            return;
        }

        codiceFiscale += calcolaCarattereControllo(codiceFiscale); // aggiunge carattere controllo

        document.getElementById("risultato").innerHTML =
            "Codice fiscale calcolato: " + codiceFiscale; // stampa risultato
    };

    reader.readAsText(file); // legge il file
}

function calcolaCarattereControllo(cf) {

    let valoriDispari = { // valori posizioni dispari
        "0":1,"1":0,"2":5,"3":7,"4":9,"5":13,"6":15,"7":17,"8":19,"9":21,
        "A":1,"B":0,"C":5,"D":7,"E":9,"F":13,"G":15,"H":17,"I":19,"J":21,
        "K":2,"L":4,"M":18,"N":20,"O":11,"P":3,"Q":6,"R":8,"S":12,"T":14,
        "U":16,"V":10,"W":22,"X":25,"Y":24,"Z":23
    };

    let valoriPari = { // valori posizioni pari
        "0":0,"1":1,"2":2,"3":3,"4":4,"5":5,"6":6,"7":7,"8":8,"9":9,
        "A":0,"B":1,"C":2,"D":3,"E":4,"F":5,"G":6,"H":7,"I":8,"J":9,
        "K":10,"L":11,"M":12,"N":13,"O":14,"P":15,"Q":16,"R":17,"S":18,
        "T":19,"U":20,"V":21,"W":22,"X":23,"Y":24,"Z":25
    };

    let somma = 0; 

    for (let i = 0; i < cf.length; i++) { 
        somma += (i % 2 === 0) ? valoriDispari[cf[i]] : valoriPari[cf[i]]; 
    }

    return "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[somma % 26]; // lettera finale
}
