// --- SCHRITT 2.1: ELEMENTE FINDEN ---
// Ich sage dem Computer, welche Teile aus dem HTML wir benutzen wollen.
// Das ist so ähnlich wie eine Fernbedienung für die Webseite.
const todoInput = document.getElementById('todoInput'); // Das Schreibfeld
const addBtn = document.getElementById('addBtn');       // Der "Hinzufügen" Knopf
const todoList = document.getElementById('todoList');   // Die Liste (ul), wo die Aufgaben hinkommen

// --- SCHRITT 2.2: DAS ARRAY ---
// Hier speichern wir alle Aufgaben. Am Anfang ist die Liste leer [].
// Ich nehme "let", weil sich die Liste ja ständig ändert.
let todos = [];

// --- SCHRITT 2.3: FUNKTION ZUM HINZUFÜGEN ---
function addTodo() {
    // .value holt den Text aus dem Feld, .trim() macht Leerzeichen am Rand weg
    const text = todoInput.value.trim();
    
    // Wenn nichts im Feld steht, meckern wir kurz
    if (text === '') {
        alert('Halt! Du musst erst etwas schreiben!');
        return; // Die Funktion hört hier auf
    }
    
    // Wir bauen ein "Objekt" für die Aufgabe. Das ist wie ein kleiner Zettel.
    const todo = {
        id: Date.now(),    // Eine Nummer aus der aktuellen Uhrzeit (damit sie einzigartig ist)
        text: text,        // Der Text von oben
        completed: false   // Am Anfang ist eine Aufgabe natürlich nicht fertig
    };
    
    // !!! MEINE AUFGABE AUS DEM TUTORIAL !!!
    // Hier füge ich das neue Todo-Objekt in unser Array "todos" ein:
    todos.push(todo);
    
    console.log('Ich habe ein Todo hinzugefügt:', todo);
    
    // Alles speichern, das Feld leeren und die Liste neu zeichnen
    saveTodos(); 
    todoInput.value = '';
    renderTodos();
}

// --- SCHRITT 3: DIE LISTE ANZEIGEN (RENDERING) ---
function renderTodos() {
    // Erstmal machen wir die Liste im HTML komplett leer,
    // damit wir sie nicht doppelt und dreifach anzeigen.
    todoList.innerHTML = '';
    
    // Jetzt gehen wir durch jede Aufgabe im Array durch
    // "forEach" ist wie eine Schleife, die für jedes Element einmal läuft.
    todos.forEach(function(todo) {
        // Wir bauen uns ein neues Listen-Element (li)
        const li = document.createElement('li');
        li.className = 'todo-item';
        
        // Wenn die Aufgabe fertig ist, bekommt sie eine CSS-Klasse zum Durchstreichen
        if (todo.completed === true) {
            li.classList.add('completed');
        }
        
        // Eine Checkbox basteln
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = todo.completed;
        // Wenn man draufklickt, soll sich der Status ändern
        checkbox.addEventListener('change', function() {
            toggleTodo(todo.id);
        });
        
        // Den Text in ein span-Element schreiben
        const span = document.createElement('span');
        span.className = 'todo-text';
        span.textContent = todo.text;
        
        // Den Lösch-Knopf bauen
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'X';
        deleteBtn.addEventListener('click', function() {
            deleteTodo(todo.id);
        });
        
        // Jetzt kleben wir alles zusammen in das li-Element
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);
        
        // Und das li-Element kommt in die große Liste im HTML
        todoList.appendChild(li);
    });
}

// --- SCHRITT 4: ERLEDIGT & LÖSCHEN ---
function toggleTodo(id) {
    // Wir suchen das passende Todo mit der ID
    const gefundenesTodo = todos.find(function(t) {
        return t.id === id;
    });
    
    if (gefundenesTodo) {
        // Das Gegenteil vom aktuellen Status setzen (true wird false, false wird true)
        gefundenesTodo.completed = !gefundenesTodo.completed;
        saveTodos();
        renderTodos();
    }
}

function deleteTodo(id) {
    // Wir behalten nur die Todos, die NICHT diese ID haben (filtern)
    todos = todos.filter(function(t) {
        return t.id !== id;
    });
    saveTodos();
    renderTodos();
}

// --- SCHRITT 5: SPEICHERN IM BROWSER ---
function saveTodos() {
    // Wir wandeln das Array in einen Text (String) um, damit der Browser es speichern kann
    const textFuerSpeicher = JSON.stringify(todos);
    localStorage.setItem('meineTodos', textFuerSpeicher);
}

function loadTodos() {
    const gespeicherterText = localStorage.getItem('meineTodos');
    if (gespeicherterText) {
        // Den Text wieder in ein echtes JavaScript-Array umwandeln
        todos = JSON.parse(gespeicherterText);
        renderTodos();
    }
}

// --- SCHRITT 2.4: EVENT LISTENER ---
// Wenn man auf den Button klickt, soll addTodo starten
addBtn.addEventListener('click', addTodo);

// Wenn man Enter drückt, soll es auch gehen
todoInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTodo();
    }
});

// Wenn die Seite lädt, holen wir die alten Daten aus dem Speicher
loadTodos();