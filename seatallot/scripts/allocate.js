function allocateSeats() {
    db.collection("students").get().then(studentsSnapshot => {
        db.collection("rooms").get().then(roomsSnapshot => {

            let students = [];
            let rooms = [];

            studentsSnapshot.forEach(doc => students.push(doc.data()));
            roomsSnapshot.forEach(doc => rooms.push(doc.data()));

            let output = "";
            let index = 0;

            rooms.forEach(room => {
                output += `<h3>Room: ${room.name}</h3><ul>`;

                for (let i = 0; i < room.capacity; i++) {
                    if (index < students.length) {
                        output += `<li>${students[index].roll} — ${students[index].name}</li>`;
                        index++;
                    }
                }

                output += "</ul>";
            });

            document.getElementById("result").innerHTML = output;

        });
    });
}
