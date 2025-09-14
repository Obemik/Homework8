const events = [

{ name: "Конференція", date: "2025-09-15", attendees: 45 },

{ name: "Воркшоп", date: "2025-08-30", attendees: 20 },

{ name: "Вебінар", date: "2025-09-01", attendees: 100 },

{ name: "Мітинг", date: "2025-09-05", attendees: 15 },

{ name: "Семінар", date: "2025-10-10", attendees: 60 }

];

function getByNameFilter(events){
    return events.filter(event => event.name.toLowerCase().includes("а") || event.name.toLowerCase().includes("е"));
};

function sortByDate(events){
    return events.sort((a, b) => new Date(a.date) - new Date(b.date));
};

function getByAttendeesFilter(events){
    const avgAttendees = Math.floor(events.reduce((sum, event) => sum + event.attendees, 0) / events.length);
    return events.filter(event => event.attendees > avgAttendees);
};

function getEventWithMaxAttendees(events){
    return Math.max(...events.map(event => event.attendees));
};

function getEventWithMinAttendees(events){
    return Math.min(...events.map(event => event.attendees));
};

function printAsString(events){
    events.forEach(event => {
  const [year, month, day] = event.date.split("-");
  const formattedDate = `${day}.${month}.${year}`;
  console.log(`${event.name} відбудеться ${formattedDate}, кількість учасників: ${event.attendees}`);
});
};

function totalFutureParticipants(events){
    const today = new Date();
    return events
      .filter(event => new Date(event.date) > today)
      .reduce((sum, event) => sum + event.attendees, 0);
};

let filteredEvents = getByNameFilter(events);
console.log("Події з 'а' або 'е' в назві:");
printAsString(filteredEvents);
console.log("-------------------");
console.log("Події, відсортовані за датою:");
printAsString(sortByDate(events));
console.log("-------------------");
console.log("Події з кількістю учасників вище середнього:");
printAsString(getByAttendeesFilter(events));
console.log("-------------------");
console.log("Подія з максимальною кількістю учасників:");
console.log(getEventWithMaxAttendees(events));
console.log("Подія з мінімальною кількістю учасників:");
console.log(getEventWithMinAttendees(events));
console.log("-------------------");
printAsString(events);
console.log("-------------------");
console.log(totalFutureParticipants(events));