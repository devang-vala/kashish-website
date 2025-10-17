const testRegister = async () => {
  const res = await fetch("http://localhost:3000/api/register-team", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      teamName: "Coders",
      eventId: "hackathon2025",
      leader: {
        name: "Aayush Prasad",
        contact: "9228788481",
        rollNumber: "U24AI091",
      },
      members: [
        { name: "Manthan", rollNumber: "I24AI018" },
        { name: "Nisarg", rollNumber: "U24AI075" },
      ],
    }),
  });

  const data = await res.json();
  console.log(data);
};

testRegister();
