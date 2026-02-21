// 1 - отримай body елемент і виведи його в консоль;
const body = document.body;
console.log(body);
// 2 - отримай елемент id="title" і виведи його в консоль;
const title = document.querySelector('#title');
console.log(title);

// 3 - отримай елемент class="list" і виведи його в консоль;
const list = document.querySelector('.list');
console.log(list);

// 4 - отримай всі елементи з атрибутом data-topic і виведи їх в консоль;

const topic = document.querySelectorAll("[data-topic]")
console.log(topic);

// 5 - отримай перший елемент з списку всіх елементів з атрибутом data-topic і виведи його в консоль;
const firstTopic = document.querySelector("[data-topic]");
console.log(firstTopic);

// 6 - отримай останній елемент з списку всіх елементів з атрибутом data-topic і виведи його в консоль;
const lastElOfTopick = topic[topic.length - 1];
console.log(lastElOfTopick);