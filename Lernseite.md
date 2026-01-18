# Lernseite: Simple Todo-App

Diese Seite fasst die wichtigsten Konzepte aus dem Ordner zusammen und beantwortet die Aufgaben. Du kannst sie als Nachschlagewerk nutzen, während du die Dateien durchgehst.

## 1. Welche Dateien wofür?
- **index.html**: Struktur der Seite (Überschrift, Eingabefeld, Button, Liste). Verknüpft CSS und JavaScript.
- **style.css**: Erscheinungsbild (Farben, Abstände, Layout mit Flexbox, Typografie, Buttons, Checkboxen).
- **app.js**: Verhalten/Logik (Elemente aus dem DOM greifen, später: Todos hinzufügen, rendern, löschen, speichern).

## 2. Wichtige Stellen in index.html
- Bindet CSS und JS ein:
  ```html
  <link rel="stylesheet" href="style.css">
  ...
  <script src="app.js"></script>
  ```
- Eingabe + Button + Liste:
  ```html
  <div class="input-section">
      <input type="text" id="todoInput" placeholder="Neue Aufgabe eingeben...">
      <button id="addBtn">Hinzufügen</button>
  </div>
  <ul id="todoList"></ul>
  ```
- IDs (`todoInput`, `addBtn`, `todoList`) sind eindeutig und dienen als Anker, damit JavaScript diese Elemente gezielt auswählen kann.

## 3. Wichtige Stellen in style.css
- Design-Variablen im `:root` (Theming an einer Stelle änderbar): Farben als OKLCH, Schriftgewichte, Border-Radius, Schatten.
- Globales Reset (`* { box-sizing: border-box; margin: 0; padding: 0; }`).
- Layout: `.container` für zentrierten Bereich; `.input-section` als Flex-Container.
- **`flex: 1` beim Input**: Das Eingabefeld dehnt sich im Flex-Container aus und nutzt den gesamten verfügbaren Platz, während der Button nur seine Breite behält.
- Verschachtelte Selektoren (z. B. `input[type="text"]` innerhalb von `.input-section`, `&.completed` in `.todo-item`). Hinweis: Das ist CSS-Nesting-Syntax, die moderne Browser zunehmend unterstützen; bei älteren Setups wäre Vorverarbeitung (z. B. SCSS) nötig.
- Klassen: `.todo-item` steuert Aussehen der einzelnen Listeneinträge, `.completed` sorgt für Durchstreichung.

## 4. DOM-Elemente und globale Variablen verstehen

### Was ist das DOM?
Das **DOM (Document Object Model)** ist eine Baumdarstellung deiner HTML-Seite im Browser. Jedes HTML-Element (z. B. `<button>`, `<input>`, `<ul>`) wird zu einem Objekt, das JavaScript manipulieren kann.

**Visualisierung:**
```
document
  └── html
       ├── head
       │    └── title
       └── body
            └── div.container
                 ├── h1
                 ├── div.input-section
                 │    ├── input#todoInput
                 │    └── button#addBtn
                 └── ul#todoList
```

### DOM-Elemente auswählen
In [app.js](app.js) siehst du:
```javascript
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
todoInput.focus();
```

**Was passiert hier?**
- `document.getElementById('todoInput')` sucht im gesamten DOM-Baum nach dem Element mit der ID `todoInput` und gibt eine **Referenz** darauf zurück.
- Diese Referenz wird in einer Variable gespeichert, damit wir später auf das Element zugreifen können (z. B. Wert auslesen, Event-Listener hinzufügen).
- `todoInput.focus()` setzt den Cursor automatisch ins Eingabefeld, wenn die Seite lädt.

**Wenn das Element nicht gefunden wird**, gibt die Methode `null` zurück. Deshalb solltest du prüfen:
```javascript
const element = document.getElementById('todoInput');
if (element) {
    element.focus(); // ✅ Sicher
} else {
    console.error('Element nicht gefunden!');
}
```

### Verschiedene Methoden zum Auswählen von Elementen

JavaScript bietet mehrere Wege, um HTML-Elemente zu finden:

#### 1. Nach ID (schnellste Methode)
```javascript
// Findet EIN Element mit der ID "intro"
const element = document.getElementById("intro");

// ⚠️ IDs müssen einzigartig sein! Jede ID darf nur einmal vorkommen.
```
**Verwendung:** Ideal für eindeutige Elemente wie Eingabefelder, Buttons, Container.

#### 2. Nach Tag-Namen
```javascript
// Findet ALLE <p>-Elemente im Dokument (gibt HTMLCollection zurück)
const paragraphs = document.getElementsByTagName("p");

// Zugriff auf das erste <p>-Element
const firstP = paragraphs[0];

// Durch alle iterieren
for (let i = 0; i < paragraphs.length; i++) {
    console.log(paragraphs[i].textContent);
}
```

**Verschachtelte Suche:**
```javascript
// Zuerst das Container-Element finden
const main = document.getElementById("main");

// Dann nur <p>-Elemente INNERHALB von #main suchen
const paragraphsInMain = main.getElementsByTagName("p");
```
**Verwendung:** Wenn du alle Elemente eines bestimmten Typs brauchst (z. B. alle Bilder, alle Links).

#### 3. Nach Klassenname
```javascript
// Findet ALLE Elemente mit der Klasse "highlight" (gibt HTMLCollection zurück)
const highlighted = document.getElementsByClassName("highlight");

// Mehrere Klassen gleichzeitig
const items = document.getElementsByClassName("todo-item completed");
```
**Verwendung:** Ideal für Styling-Gruppen oder wiederkehrende Elemente.

#### 4. Mit CSS-Selektoren (modernste Methode, sehr flexibel)
```javascript
// Einzelnes Element nach CSS-Selektor (gibt das ERSTE Ergebnis zurück)
const container = document.querySelector('.container');
const firstButton = document.querySelector('button');
const specificInput = document.querySelector('input[type="text"]');

// ALLE passenden Elemente (gibt NodeList zurück)
const allButtons = document.querySelectorAll('button');
const completedTodos = document.querySelectorAll('.todo-item.completed');

// Komplexe Selektoren
const firstListItem = document.querySelector('#todoList > li:first-child');
```
**Verwendung:** Flexibelste Methode, unterstützt alle CSS-Selektoren. Bevorzugt bei modernen Projekten.

### Vergleich: HTMLCollection vs. NodeList
| **Methode** | **Rückgabe** | **Live?** | **Array-Methoden?** |
|-------------|-------------|-----------|---------------------|
| `getElementsByTagName()` | HTMLCollection | ✅ Ja (ändert sich automatisch) | ❌ Nein |
| `getElementsByClassName()` | HTMLCollection | ✅ Ja | ❌ Nein |
| `querySelectorAll()` | NodeList | ❌ Nein (statisch) | ⚠️ Teilweise (`forEach`) |
| `getElementById()` | Element oder `null` | - | - |
| `querySelector()` | Element oder `null` | - | - |

**Beispiel "Live" vs. "Statisch":**
```javascript
// Live HTMLCollection
const buttons = document.getElementsByTagName('button');
console.log(buttons.length); // z. B. 2

// Neuen Button hinzufügen
const newBtn = document.createElement('button');
document.body.appendChild(newBtn);

console.log(buttons.length); // 3 (automatisch aktualisiert!)

// Statische NodeList
const buttonsStatic = document.querySelectorAll('button');
console.log(buttonsStatic.length); // 3

// Noch einen Button hinzufügen
document.body.appendChild(document.createElement('button'));

console.log(buttonsStatic.length); // Immer noch 3 (nicht aktualisiert)
```

### Praxis-Tipp: Welche Methode wann?
- **Eindeutiges Element:** `getElementById()` oder `querySelector('#id')`
- **Alle Elemente einer Klasse:** `querySelectorAll('.class')`
- **Alle Elemente eines Tags:** `getElementsByTagName()` (performanter) oder `querySelectorAll('tag')`
- **Komplexe Abfragen:** `querySelector()` / `querySelectorAll()`

### Globale Variablen in JavaScript

**Was ist eine globale Variable?**
Eine globale Variable ist eine Variable, auf die von **jeder Funktion oder jedem Block** innerhalb deines JavaScript-Codes aus zugegriffen werden kann.

**Vereinfacht ausgedrückt:** Wenn du eine Variable **außerhalb** einer Funktion oder eines Blocks deklarierst, wird sie automatisch zu einer globalen Variable.

**In unserem Code:**
```javascript
// GLOBALE Variablen (außerhalb von Funktionen deklariert)
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

function addTodo() {
    // LOKALE Variable (nur in dieser Funktion sichtbar)
    const text = todoInput.value.trim();
    
    // Aber: todoInput ist global, also hier zugreifbar!
}

function deleteTodo(id) {
    // todoList ist global, also auch hier zugreifbar!
    todoList.innerHTML = '';
}
```

**Warum verwenden wir globale Variablen für DOM-Elemente?**
✅ **Vorteile:**
- **Wiederverwendbarkeit:** Mehrere Funktionen (`addTodo`, `renderTodos`, `deleteTodo`) müssen auf dieselben DOM-Elemente zugreifen.
- **Performance:** Das Element wird nur **einmal** beim Laden der Seite gesucht, nicht bei jedem Funktionsaufruf.
- **Lesbarkeit:** Variablennamen wie `todoInput` sind klarer als wiederholte `document.getElementById('todoInput')`.

⚠️ **Nachteile und Vorsicht:**
- **Name-Konflikte:** Wenn du versehentlich denselben Namen zweimal verwendest, überschreibst du die erste Variable.
  ```javascript
  const todoInput = document.getElementById('todoInput');
  // ... 100 Zeilen Code ...
  const todoInput = 'Ups!'; // ❌ Fehler! const kann nicht neu zugewiesen werden
  ```
- **Unerwartete Änderungen:** Jede Funktion kann die globale Variable ändern, was zu Bugs führen kann.
- **Speicher:** Globale Variablen bleiben im Speicher, solange die Seite geöffnet ist.

**Best Practices:**
1. **Verwende `const` statt `var`:** `const` verhindert versehentliches Überschreiben.
   ```javascript
   const todoInput = ...;  // ✅ Kann nicht neu zugewiesen werden
   let todos = [];         // ✅ Kann geändert werden (Array-Inhalte, nicht die Variable)
   var oldWay = ...;       // ❌ Veraltet, kann zu Problemen führen
   ```

2. **Minimiere globale Variablen:** Nur DOM-Referenzen und zentrale Daten-Arrays sollten global sein.

3. **Klare Namen:** `todoInput` ist besser als `input1` oder `x`.

4. **Dokumentation:** Kommentiere, was die Variable macht:
   ```javascript
   // Referenz zum Eingabefeld für neue Todos
   const todoInput = document.getElementById('todoInput');
   ```

### Zusammenfassung für app.js
- Die drei globalen Konstanten (`todoInput`, `addBtn`, `todoList`) speichern **Referenzen** zu DOM-Elementen.
- Dadurch können alle Funktionen in der Datei auf diese Elemente zugreifen, ohne sie jedes Mal neu zu suchen.
- Wir verwenden `const`, damit niemand versehentlich `todoInput = etwasAnderes` schreiben kann.
- Diese Variablen brauchst du, um später Events zu registrieren (Klick auf Button, Enter-Taste) und die Liste zu füllen.

## 5. Verständnisfragen beantwortet
- **Welche drei Dateien brauchen wir und wofür?** Siehe Abschnitt 1 (HTML = Struktur, CSS = Stil, JS = Logik).
- **Warum `id`-Attribute?** Eindeutige Hooks, damit JavaScript (oder CSS) exakt ein bestimmtes Element auswählen und verändern kann. IDs sind einzigartig im gesamten Dokument und perfekt für `getElementById()`.
- **Was bewirkt `flex: 1` beim Input?** Das Feld wächst im Flex-Container und nimmt den freien Platz ein; der Button bleibt kompakt.
Der Button daneben bleibt gleich und das Eingabefeld passtr sich daran an.

**Zusätzliche Verständnisfragen zu DOM und Variablen:**
- **Was ist der Unterschied zwischen `getElementById` und `querySelector`?** 
  - `getElementById` sucht nur nach IDs (schneller, spezifischer).
  - `querySelector` akzeptiert jeden CSS-Selektor (`.class`, `#id`, `tag`, `[attribute]`, etc.).
- **Warum `const` für DOM-Elemente?** Die Referenz zum Element soll nicht überschrieben werden. Das Element selbst kann sich ändern (Inhalt, Stil), aber die Variable zeigt immer auf dasselbe Element.
- **Was passiert, wenn `getElementById` das Element nicht findet?** Es gibt `null` zurück. Deshalb solltest du prüfen: `if (element) { ... }` vor der Verwendung.
- **Sind alle Variablen außerhalb von Funktionen global?** Ja, wenn sie im obersten Scope (nicht in `{}`) deklariert sind.

## 6. Begriffe, die oft unbekannt sind
- **OKLCH-Farben**: Modernes Farbmodell; Syntax `oklch(L C H)`, liefert bessere Farbabstimmung und Kontrast.
- **CSS-Variablen** (`--primary`): Werte zentral definieren und mehrfach nutzen; änderst du den Wert, passt sich das ganze Theme an.
- **Flexbox**: Layout-Modell für Reihen/Spalten. Wichtige Eigenschaften: `display: flex`, `gap`, `align-items`, `flex: 1`.
- **Box-Schatten** (`box-shadow`), **Gradients** (`linear-gradient`): Rein optische Effekte.
- **DOM (Document Object Model)**: Baumdarstellung des HTML im Browser; über JavaScript greifst du mit `document.getElementById`, `querySelector`, `createElement` darauf zu.
- **Globale vs. Lokale Variablen**: 
  - **Global**: Außerhalb von Funktionen deklariert, überall zugreifbar, bleibt im Speicher.
  - **Lokal**: Innerhalb einer Funktion deklariert, nur dort sichtbar, wird nach Funktionsende gelöscht.
- **const vs. let vs. var**:
  - `const`: Kann nicht neu zugewiesen werden (Referenz ist fix). ✅ Bevorzugt für DOM-Elemente.
  - `let`: Kann neu zugewiesen werden. ✅ Gut für Zähler, Schleifen.
  - `var`: Veraltet, hat unvorhersehbares Scoping. ❌ Vermeide es.
- **Event-Listener**: Funktion, die auf Benutzer-Aktionen reagiert (Klick, Tastendruck, etc.). Syntax: `element.addEventListener('click', funktion)`.
- **NodeList vs. Array**: `querySelectorAll()` gibt eine NodeList zurück, kein echtes Array. Um Array-Methoden zu nutzen: `Array.from(nodeList)`.

## 7. Mini-Cheat-Sheet für die nächste Implementierung

### DOM-Manipulation
- **Element auswählen (ID)**: `const el = document.getElementById('id');`
- **Element auswählen (CSS-Selektor)**: `const el = document.querySelector('.class');`
- **Mehrere Elemente**: `const list = document.querySelectorAll('button');`
- **Neues Element erstellen**: `const li = document.createElement('li');`
- **Text setzen**: `li.textContent = 'Beispiel';` (sicher) oder `li.innerHTML = '<strong>HTML</strong>';` (unsicher bei User-Input!)
- **Element einfügen**: `parent.appendChild(child);`
- **Element entfernen**: `element.remove();` oder `parent.removeChild(child);`
- **Inhalt leeren**: `element.innerHTML = '';`
- **Klasse hinzufügen/entfernen**: `element.classList.add('active');` / `element.classList.remove('active');`
- **Attribut ändern**: `input.value = 'Neuer Wert';` oder `img.src = 'bild.png';`

### Events
- **Event registrieren**: `button.addEventListener('click', addTodo);`
- **Event mit Parameter**: `button.addEventListener('click', () => deleteTodo(5));`
- **Mehrere Events**: Rufe `addEventListener` mehrfach auf demselben Element auf.

### Variablen und Daten
- **Globale Konstante**: `const todos = [];` (außerhalb von Funktionen)
- **Array erweitern**: `todos.push(newTodo);`
- **Array durchlaufen**: `todos.forEach(todo => console.log(todo));`
- **Array filtern**: `const done = todos.filter(t => t.completed);`

### LocalStorage
- **Speichern**: `localStorage.setItem('todos', JSON.stringify(todos));`
- **Laden**: `const data = JSON.parse(localStorage.getItem('todos'));`
- **Löschen**: `localStorage.removeItem('todos');` oder `localStorage.clear();`

## 8. Wie weiter üben?
1) Baue die `addTodo`-Funktion aus dem README fertig und verknüpfe sie mit dem Button.
2) Implementiere `renderTodos` und die Hilfsfunktionen `toggleTodo`, `deleteTodo`.
3) Ergänze `saveTodos`/`loadTodos`, um Daten zu behalten.
4) Spiele in `style.css` mit Farben oder Abständen, um den Effekt der Variablen zu sehen.

Viel Erfolg beim Lernen! Notiere dir Fragen direkt im Code als Kommentar oder ergänze diese Datei, wenn du neue Erkenntnisse sammelst.

---

# Teil 2: JavaScript Grundlagen (Detaillierte Anleitung)

## 10. Schritt 2.1: DOM-Elemente auswählen

Erstelle eine Datei mit dem Namen `app.js` und beginne mit dem Zugriff auf HTML-Elemente:

```javascript
// DOM-Elemente auswählen
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
```

### Erklärung:
- `document.getElementById()` gibt uns Zugriff auf HTML-Elemente
- Vergleichbar mit Python: In Python würdest du auf Objekt-Attribute zugreifen (z. B. `objekt.eigenschaft`)
- Diese globalen Variablen speichern **Referenzen** zu den HTML-Elementen (keine Kopien, sondern Links zu den echten Elementen im DOM)

### Vertiefungsfragen mit Antworten:

#### Wie können Sie auf die h1-Überschrift zugreifen?

**Antwort:**
Die `h1`-Überschrift hat keine ID. Es gibt mehrere Wege:

```javascript
// Option 1: Nach Tag-Namen (schnell, wenn es nur ein h1 gibt)
const heading = document.querySelector('h1');
const heading = document.querySelector('h1'); // Nur erstes h1-Element

// Option 2: Mit querySelector und CSS-Selektor
const heading = document.querySelector('h1');

// Option 3: Mit getElementsByTagName (gibt HTMLCollection zurück)
const allHeadings = document.getElementsByTagName('h1');
const firstHeading = allHeadings[0]; // Zugriff auf erstes Element

// Option 4: Wenn man eine Klasse hinzufügt (nicht vorhanden, aber möglich)
// <h1 class="title">Meine Todos</h1>
const heading = document.querySelector('.title');
```

**Best Practice:** Für eindeutige Elemente `querySelector()` nutzen, da es am flexibelsten ist.

---

#### Welche Funktionen geben ein Objekt und welche eine Liste/Collection zurück?

**Antwort:**
| Methode | Rückgabe-Typ | Beschreibung |
|---------|-------------|-------------|
| `getElementById()` | **Element (Objekt)** | Einzelnes Element oder `null` |
| `querySelector()` | **Element (Objekt)** | Erstes passendes Element oder `null` |
| `getElementsByClassName()` | **HTMLCollection** | Live-Sammlung mehrerer Elemente |
| `getElementsByTagName()` | **HTMLCollection** | Live-Sammlung mehrerer Elemente |
| `querySelectorAll()` | **NodeList** | Statische Sammlung mehrerer Elemente |

**Praktisches Beispiel:**
```javascript
// Gibt OBJEKT zurück (kann direkt auf Eigenschaften zugreifen)
const input = document.getElementById('todoInput');
console.log(input.value); // ✅ Funktioniert direkt

// Gibt HTMLCOLLECTION/NODELIST zurück (benötigt [index] für Zugriff)
const allButtons = document.querySelectorAll('button');
console.log(allButtons[0].textContent); // ✅ Zugriff auf erstes Element
console.log(allButtons.length); // ✅ Länge des Arrays

// Fehler: HTMLCollection ist kein Objekt
// console.log(allButtons.textContent); // ❌ undefined (allButtons ist eine Sammlung!)
```

**⚠️ Wichtig:** Wenn eine Methode eine Sammlung (HTMLCollection/NodeList) zurückgibt, musst du mit `[0]` auf das erste Element zugreifen!

---

## 11. Schritt 2.2: Array für Todos erstellen

Siehe dazu ausführlich **Punkt 9** in dieser Datei. Dort findest du die Antworten zu:
- Warum `let` statt `const`?
- Welchen Datentyp hat ein Todo-Element?
- Welche Methode zum Hinzufügen?
- Zwei Iterationsmöglichkeiten
- Können verschiedene Datentypen gemischt werden?

---

## 12. Schritt 2.3: Erste Funktion - Todo hinzufügen

Jedes Mal wenn der User auf den Button "Hinzufügen" klickt, soll die Aufgabe der Liste hinzugefügt werden. Fügen Sie folgende Funktion zu `app.js` hinzu:

```javascript
// Funktion zum Hinzufügen eines Todos
function addTodo() {
    const text = todoInput.value.trim();
    
    // Prüfen ob Eingabe leer ist
    if (text === '') {
        alert('Bitte eine Aufgabe eingeben!');
        return;
    }
    
    // Todo-Objekt erstellen
    const todo = {
        id: Date.now(), // Einfache eindeutige ID
        text: text,
        completed: false
    };
    
    // Debug Log zum überprüfen
    console.log('DEBUG: Neues Todo hinzugefügt:', todo);

    // Todo-Objekt zum Array hinzufügen
    // !!!IHRE AUFGABE - Ergänzen Sie diese Zeile!!!
    todos.push(todo); // ← Hier die Lösung

    // Debug Log zum überprüfen
    console.log('DEBUG: Alle Todos:', todos);
    
    // Eingabefeld leeren
    todoInput.value = '';
    
    // Liste aktualisieren
    renderTodos();
}
```

### Konzepte erklärt:

**`.value`** – Wert aus Eingabefeld holen
```javascript
const text = todoInput.value; // Holt den eingegebenen Text
console.log(text); // z. B. "   Einkaufen   "
```

**`.trim()`** – Leerzeichen entfernen (wie Python `.strip()`)
```javascript
const text = "   Einkaufen   ".trim();
console.log(text); // "Einkaufen" (ohne Leerzeichen)
```

**`Date.now()`** – Eindeutige ID basierend auf Zeit
```javascript
const id = Date.now(); // z. B. 1705158234567
// Millisekunden seit 1. Januar 1970
// Vorteil: Garantiert unterschiedlich bei jedem Aufruf
```

**Objekte in JavaScript** – Ähnlich wie Dictionaries in Python
```javascript
// Python
todo = {'id': 1, 'text': 'Einkaufen', 'completed': False}

// JavaScript
const todo = {
    id: 1,
    text: 'Einkaufen',
    completed: false
};

// Zugriff in beiden:
console.log(todo.text); // 'Einkaufen'
console.log(todo['text']); // Auch möglich in JS
```

### Fragen zur addTodo-Funktion:

#### Was macht die Funktion `alert()`?

**Antwort:**
`alert()` öffnet ein Browser-Pop-up-Fenster mit einer Nachricht. Der Benutzer muss auf "OK" klicken, um weiterzumachen.

```javascript
alert('Bitte eine Aufgabe eingeben!');
// → Zeigt ein Pop-up mit dieser Nachricht
```

**Alternativen:**
```javascript
// Besser: Fehlermeldung in der Seite anzeigen (nicht so nervig)
const errorDiv = document.getElementById('error');
errorDiv.textContent = 'Bitte eine Aufgabe eingeben!';

// Oder: Konsolen-Warnung (nur für Entwickler sichtbar)
console.warn('Bitte eine Aufgabe eingeben!');
```

---

#### Wo ist die Ausgabe von `console.log()` zu sehen?

**Antwort:**
`console.log()` gibt Ausgaben in der **Browser Developer Console** aus, nicht auf der Webseite selbst!

**Wie man die Console öffnet:**
- **Chrome/Firefox:** `F12` oder `Strg+Shift+J` (Windows) / `Cmd+Option+J` (Mac)
- **Safari:** `Cmd+Option+U`
- Oder: Rechtsklick → "Inspect" → Tab "Console"

**Beispiel:**
```javascript
console.log('Dies ist eine normale Nachricht');
console.warn('Dies ist eine Warnung (gelb)');
console.error('Dies ist ein Fehler (rot)');
console.table(todos); // Gibt Array als Tabelle aus
```

**Ausgabe in der Console:**
```
DEBUG: Neues Todo hinzugefügt: {id: 1705158234567, text: "Einkaufen", completed: false}
DEBUG: Alle Todos: [{id: 1705158234567, text: "Einkaufen", completed: false}]
```

---

#### Warum passiert noch nichts, wenn wir auf den Button klicken?

**Antwort:**
Die Funktion `addTodo()` existiert, ist aber nicht mit dem Button verbunden. Der Browser weiß nicht, dass er `addTodo()` aufrufen soll, wenn der Button geklickt wird.

**Lösung:** Siehe **Schritt 2.4** – Event-Listener registrieren.

---

## 13. Schritt 2.4: Event Listener registrieren

Damit die `addTodo()`-Funktion aufgerufen wird, musst du den Button mit der Funktion verbinden:

```javascript
// Event Listener für den Button
addBtn.addEventListener('click', addTodo);
```

### Erklärung:
- `addEventListener()` verbindet eine Benutzer-Aktion mit einer Funktion
- `'click'` ist das Event (Button-Klick)
- `addTodo` ist die Funktion, die aufgerufen werden soll (ohne Klammern `()`)

**⚠️ WICHTIG:** Schreibe `addTodo` (ohne `()`), nicht `addTodo()`!

```javascript
// ✅ RICHTIG: Die Funktion wird später aufgerufen
addBtn.addEventListener('click', addTodo);

// ❌ FALSCH: Die Funktion wird sofort aufgerufen und gibt ein Ergebnis zurück
addBtn.addEventListener('click', addTodo()); // addTodo läuft direkt ab!
```

### Optional: Enter-Taste als Event registrieren

```javascript
// Event Listener für Enter-Taste im Eingabefeld
todoInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        addTodo();
    }
});
```

**Erklärung:**
- `'keypress'` – wird ausgelöst, wenn eine Taste gedrückt wird
- `event.key === 'Enter'` – prüft, ob die Enter-Taste gedrückt wurde
- `(event) => { ... }` – **Arrow-Funktion** (kürzere Schreibweise für Funktionen)

### Arrow-Funktionen verstehen

**Normale Funktion:**
```javascript
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        addTodo();
    }
}
todoInput.addEventListener('keypress', handleKeyPress);
```

**Arrow-Funktion (modern und kürzer):**
```javascript
// Variante 1: Mit geschweiften Klammern
todoInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        addTodo();
    }
});

// Variante 2: Einzeiliger Body (sehr kurz)
todoInput.addEventListener('keypress', (event) => {
    event.key === 'Enter' && addTodo();
});
```

**Vorteile von Arrow-Funktionen:**
- Kürzer und moderner
- Keine Neudefinition von `this` (wichtig in OOP)
- Ideal für Callbacks (wie bei Event-Listenern)

---

## 14. Verständnisfragen zu JavaScript Grundlagen

#### 1) Was ist der Unterschied zwischen `let` und `const`?

**Antwort:**
- **`const`**: Konstante – kann nach der ersten Zuweisung **nicht geändert** werden
- **`let`**: Variable – kann beliebig oft geändert werden
- **`var`**: Veraltet – hat merkwürdiges Scoping, verwende es nicht

```javascript
const x = 10;
x = 20; // ❌ FEHLER! TypeError: Assignment to constant variable

let y = 10;
y = 20; // ✅ OK

const obj = {a: 1};
obj.a = 2; // ✅ OK! Das Objekt selbst wird nicht geändert, nur die Eigenschaft
obj = {}; // ❌ FEHLER! Die Variable kann nicht neu zugewiesen werden
```

**Faustregel:** Nutze `const` standard, `let` wenn nötig, `var` nie!

---

#### 2) Vergleiche: Wie würdest du in Python auf die Eigenschaft `.value` zugreifen?

**Antwort:**
In Python würde es genauso sein, JavaScript und Python sind sich hier ähnlich:

```python
# Python - wenn input ein Objekt ist
text = input.value

# Oder mit getattr
text = getattr(input, 'value')
```

```javascript
// JavaScript
const text = todoInput.value;

// Oder mit Klammernnotation
const text = todoInput['value'];
```

**Der Unterschied:** JavaScript DOM-Elemente haben automatisch Eigenschaften wie `.value`, `.textContent`, `.innerHTML`, die Python-Objekte müssen explizit definiert werden.

---

#### 3) Warum verwenden wir `Date.now()` für die ID statt einfach 1, 2, 3...?

**Antwort:**
Weil `Date.now()` garantiert **eindeutig** ist, während manuelle Nummern kollidieren können.

```javascript
// ❌ Schlechte Lösung: Manuelle IDs
let nextId = 1;
const todo1 = {id: nextId++, text: 'Einkaufen'}; // id: 1
const todo2 = {id: nextId++, text: 'Sport'};    // id: 2
// Problem: Wenn ein Todo gelöscht wird, ist die Nummerierung kaputt

// ✅ Bessere Lösung: Date.now()
const todo1 = {id: Date.now(), text: 'Einkaufen'}; // id: 1705158234567
const todo2 = {id: Date.now(), text: 'Sport'};    // id: 1705158234568
// Vorteil: Jede ID ist einzigartig, auch wenn Todos gelöscht werden
```

**Noch besser:** UUID-Bibliotheken, aber für diese App reicht `Date.now()`.

---

#### 4) Was passiert, wenn du `addEventListener()` zweimal mit demselben Event auf demselben Element aufrufst?

**Antwort:**
Beide Event-Listener werden ausgeführt! Sie überlagern sich nicht, sondern **addieren sich**.

```javascript
addBtn.addEventListener('click', function() {
    console.log('Erstes Listener');
});

addBtn.addEventListener('click', function() {
    console.log('Zweites Listener');
});

// Wenn Button geklickt wird:
// Konsole zeigt:
// "Erstes Listener"
// "Zweites Listener"
```

**Wichtig:** Das ist anders als bei direkten Ereignis-Handlern:
```javascript
addBtn.onclick = function() { console.log('Listener 1'); };
addBtn.onclick = function() { console.log('Listener 2'); }; // Überschreibt den ersten!

// Nur "Listener 2" wird ausgeführt
```

**Best Practice:** Nutze `addEventListener()`, nicht `onclick =`.

---

#### 5) Erkläre den Unterschied: `addBtn.addEventListener('click', addTodo)` vs `addBtn.addEventListener('click', addTodo())`

**Antwort:**
Der kritische Unterschied ist die **fehlende Klammer**:

```javascript
// ✅ RICHTIG: Ohne Klammern
// addTodo wird SPÄTER aufgerufen, wenn der Button geklickt wird
addBtn.addEventListener('click', addTodo);

// ❌ FALSCH: Mit Klammern
// addTodo wird SOFORT aufgerufen (beim Laden der Seite)
// Der Rückgabewert (undefined) wird als Listener registriert → FEHLER
addBtn.addEventListener('click', addTodo());
```

**Praktisches Beispiel:**
```javascript
function addTodo() {
    console.log('Todo hinzugefügt');
    return 'Fertig'; // Rückgabewert
}

// ✅ Korrekt
addBtn.addEventListener('click', addTodo);
// Konsole (beim Klick): "Todo hinzugefügt"

// ❌ Falsch
addBtn.addEventListener('click', addTodo());
// Konsole (sofort beim Laden): "Todo hinzugefügt"
// Dann Fehler: addEventListener erwartet eine Funktion, keine Zahl/String
```

**Merksatz:** `addEventListener(event, funktionsname)` – keine Klammern!

---

#### 6) Ist es wichtig, in welcher Reihenfolge Variablen, Funktionen und EventListener im Code stehen?

**Antwort:**
**Ja, aber nicht immer!** Es kommt auf die Reihenfolge an:

```javascript
// ✅ RICHTIG: Variablen → Funktionen → Event-Listener
const addBtn = document.getElementById('addBtn');

function addTodo() {
    console.log('Todo hinzugefügt');
}

addBtn.addEventListener('click', addTodo);
```

**Was funktioniert auch:**
```javascript
// ✅ OK: Funktionen können vor ihrer Deklaration aufgerufen werden (Hoisting)
addBtn.addEventListener('click', addTodo);

function addTodo() {
    console.log('Todo hinzugefügt');
}

const addBtn = document.getElementById('addBtn');
```

**Was NICHT funktioniert:**
```javascript
// ❌ FEHLER: addBtn ist noch nicht definiert
addBtn.addEventListener('click', addTodo); // ❌ ReferenceError: addBtn is not defined

const addBtn = document.getElementById('addBtn');
```

**Best Practice Reihenfolge:**
1. **Imports/Globale Setup**
2. **DOM-Elemente auswählen**
3. **Globale Daten (Arrays, Objekte)**
4. **Funktionen definieren**
5. **Event-Listener registrieren**

Beispiel:
```javascript
// 1. DOM-Elemente
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

// 2. Globale Daten
let todos = [];

// 3. Funktionen
function addTodo() { ... }
function renderTodos() { ... }
function deleteTodo(id) { ... }

// 4. Event-Listener
addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') addTodo();
});
```

Diese Struktur ist übersichtlich und verhindert Fehler!


## 9. Array für Todos erstellen und wichtige Fragen

Um die erstellten Aufgaben abzulegen, nutzen wir ein Array – ähnlich wie eine Liste in Python:
```javascript
// Daten-Array für unsere Todos
let todos = [];
```

### Diskussionspunkte mit Antworten:

#### 1) Warum `let` statt `const`?

**Antwort:**
- `const` (Konstante): Der Wert kann nach der ersten Zuweisung **nicht neu zugewiesen** werden. Eine Neuzuweisung führt zu einem Fehler.
- `let` (Variable): Der Wert **kann verändert werden**. Das ist hier wichtig, weil wir das gesamte Array neu zuweisen, wenn wir Todos filtern (z. B. beim Löschen).

**Beispiel:**
```javascript
const todos = [];
todos.push({id: 1, text: 'Test'}); // ✅ Funktioniert (Array-Inhalt ändert sich)
todos = []; // ❌ FEHLER! Die Variable selbst kann nicht neu zugewiesen werden

let todos = [];
todos = todos.filter(t => t.id !== 1); // ✅ Funktioniert (Neuzuweisung erlaubt)
```

**Merksatz:** `const` für die Referenz zum Array selbst, wenn sie sich nicht ändert. `let` wenn das Array komplett neu zugewiesen wird.

---

#### 2) Welchen Datentyp wird unser Todo-Element haben?

**Antwort: Objekt (Object)**

Jedes Todo ist ein **JavaScript-Objekt** mit Eigenschaften:
```javascript
// Ein einzelnes Todo-Objekt
const todo = {
    id: 1,           // number - eindeutige ID
    text: 'Einkaufen',  // string - Aufgabenbeschreibung
    completed: false // boolean - Erledigt oder nicht?
};

// Das Array speichert mehrere Objekte
let todos = [
    { id: 1, text: 'Einkaufen', completed: false },
    { id: 2, text: 'Sport', completed: true },
    { id: 3, text: 'Lernen', completed: false }
];
```

**Struktur:**
- Das Array enthält Objekte
- Jedes Objekt hat mehrere Eigenschaften mit unterschiedlichen Datentypen
- Mit `dot-notation` greifst du auf die Eigenschaften zu: `todo.text`, `todo.completed`

---

#### 3) Mit welcher Methode können wir Elemente in dieses Array hinzufügen?

**Antwort: `.push()`-Methode**

Die `push()`-Methode fügt ein Element am **Ende** des Arrays hinzu und gibt die neue Länge zurück:
```javascript
const newTodo = {
    id: Date.now(),
    text: 'Neue Aufgabe',
    completed: false
};

todos.push(newTodo);  // ✅ newTodo wird ans Ende des Arrays hinzugefügt
console.log(todos.length); // Länge des Arrays
```

**Andere Array-Methoden zum Hinzufügen:**
```javascript
// unshift() - fügt am ANFANG ein
todos.unshift(newTodo); // Neues Element an Position 0

// splice() - fügt an beliebiger Position ein
todos.splice(1, 0, newTodo); // Bei Index 1 einfügen, 0 Elemente löschen
```

**Vergleich:**
| Methode | Einfügung | Gibt zurück | Ändert Original? |
|---------|-----------|------------|------------------|
| `push()` | Ende | neue Länge | ✅ Ja |
| `unshift()` | Anfang | neue Länge | ✅ Ja |
| `splice()` | beliebig | gelöschte Elemente | ✅ Ja |
| `concat()` | kombiniert | neues Array | ❌ Nein (neues Array) |

---

#### 4) Welche zwei Möglichkeiten gibt es, mit einer Schleife über alle Elemente zu iterieren?

**Antwort: `forEach()` und `for...of` Loop**

**Möglichkeit 1: `forEach()`** (modern, empfohlen)
```javascript
todos.forEach(function(todo) {
    console.log(todo.text);
});

// Oder mit Arrow-Funktion (kürzer):
todos.forEach(todo => {
    console.log(todo.text);
});
```

**Möglichkeit 2: `for...of` Loop** (auch modern und lesbar)
```javascript
for (const todo of todos) {
    console.log(todo.text);
}
```

**Zusätzliche Möglichkeiten (weniger modern):**
```javascript
// Klassische for-Schleife (wie in Python: for i in range(...))
for (let i = 0; i < todos.length; i++) {
    console.log(todos[i].text);
}

// while-Schleife
let i = 0;
while (i < todos.length) {
    console.log(todos[i].text);
    i++;
}
```

**Vergleich:**
| Methode | Lesbarkeit | Moderne Syntax | Bricht ab mit `break`? |
|---------|-----------|-----------------|----------------------|
| `forEach()` | ✅ Sehr gut | ✅ Ja | ❌ Nein |
| `for...of` | ✅ Sehr gut | ✅ Ja | ✅ Ja |
| `for (i...)` | ⚠️ Okay | ❌ Eher alt | ✅ Ja |
| `while` | ⚠️ Okay | ❌ Eher alt | ✅ Ja |

**Beispiel mit `map()` (Transformation):**
```javascript
// Wenn du auf Basis der Todos neue Daten brauchst:
const todoTexts = todos.map(todo => todo.text);
// Ergebnis: ['Einkaufen', 'Sport', 'Lernen']
```

---

#### 5) Zusatzfrage: Können Sie Elemente mit verschiedenen Datentypen zu einem Array hinzufügen?

**Antwort: JA, JavaScript Arrays können beliebige Datentypen speichern!**

```javascript
let mixedArray = [];

// Verschiedene Datentypen hinzufügen:
mixedArray.push(42);              // number
mixedArray.push('Hallo');         // string
mixedArray.push(true);            // boolean
mixedArray.push({id: 1});         // object
mixedArray.push([1, 2, 3]);       // array (ist auch ein object)
mixedArray.push(null);            // null
mixedArray.push(undefined);       // undefined
mixedArray.push(function() {});   // function

console.log(mixedArray);
// [42, 'Hallo', true, {id: 1}, [1, 2, 3], null, undefined, ƒ]
```

**⚠️ ABER: Für die Todo-App ist das SCHLECHT!**

Bei unserer Todo-App sollten **alle Elemente im Array den gleichen Aufbau haben** (eine konsistente Struktur):
```javascript
// ✅ GUT: Konsistente Struktur
let todos = [
    {id: 1, text: 'Einkaufen', completed: false},
    {id: 2, text: 'Sport', completed: true},
    {id: 3, text: 'Lernen', completed: false}
];

// ❌ SCHLECHT: Inkonsistente Struktur
let todos = [
    {id: 1, text: 'Einkaufen', completed: false},
    'Nur ein String',
    42,
    {id: 2, text: 'Sport'} // Hier fehlt 'completed'!
];
```

**Warum ist Konsistenz wichtig?**
- Code wird unübersichtlich und fehleranfällig
- `forEach`-Schleifen funktionieren nicht mehr zuverlässig
- Du kannst nicht davon ausgehen, dass `todo.text` existiert
- Debugging wird zum Alptraum

**Best Practice:**
Nutze konsistente Datenstrukturen. Alle Todos haben die gleiche Form!