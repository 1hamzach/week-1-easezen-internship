# JavaScript Event Loop Notes

## Synchronous Execution

Synchronous execution means JavaScript runs code one line at a time. It waits for the current line to finish before moving to the next line.

Example:

```javascript
console.log("Step 1");
console.log("Step 2");
console.log("Step 3");
```

Output:

```
Step 1
Step 2
Step 3
```

---

## Asynchronous Execution

Asynchronous execution means JavaScript starts a task that takes time and continues running the next lines without waiting.

Example:

```javascript
console.log("Start");

setTimeout(() => {
    console.log("Task Finished");
}, 2000);

console.log("End");
```

Output:

```
Start
End
Task Finished
```

The timer runs in the background while JavaScript continues executing the remaining code.

---

## Call Stack

The Call Stack is where JavaScript executes functions. It follows the **Last In, First Out (LIFO)** rule, meaning the last function added is the first one to finish.

Example:

```javascript
function first() {
    console.log("First");
}

function second() {
    first();
    console.log("Second");
}

second();
```

Output:

```
First
Second
```

---

## Callback Queue

The Callback Queue is a waiting area for callback functions.

When an asynchronous task like `setTimeout()` finishes, its callback is placed in the Callback Queue. It waits there until the Call Stack becomes empty.

---

## Event Loop

The Event Loop keeps checking whether the Call Stack is empty.

- If the Call Stack is busy, the callback stays in the Callback Queue.
- If the Call Stack is empty, the Event Loop moves the callback to the Call Stack, where it is executed.

---

## Simple Diagram

```
setTimeout()
      |
      v
 Browser Timer
      |
      v
Callback Queue
      |
      v
 Event Loop
      |
      v
 Call Stack
      |
      v
 Executes Callback
```

---

## Simple Analogy

Think of a teacher in a classroom.

- Teacher = Call Stack
- Students waiting outside = Callback Queue
- Class Monitor = Event Loop

The monitor only lets a student enter when the teacher is free. In the same way, the Event Loop only moves callbacks to the Call Stack when JavaScript has finished its current work.

---

## Conclusion

The Event Loop helps JavaScript perform asynchronous tasks without stopping the execution of the rest of the program. This makes applications faster and more responsive.