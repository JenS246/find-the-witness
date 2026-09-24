const person = (id, name, portrait, place, time, role) => ({
  id,
  name,
  portrait,
  facts: { place, time, role },
  tags: [place, time, role],
});

const clue = (key, value, text, conflicts) => ({ key, value, text, conflicts });

export const cases = [
  {
    id: "falling-flowerpot",
    title: "The Falling Flowerpot",
    sentence: "A flowerpot fell from an apartment balcony and damaged a parked car.",
    clues: [
      clue("place", "Outside", "The witness was outside.", { Inside: "was inside." }),
      clue("time", "10:30 AM", "The witness arrived before noon.", { "1:15 PM": "arrived after noon.", "3:40 PM": "arrived after noon." }),
      clue("role", "Neighbor", "The witness did not work for either party.", { Employee: "worked for a party.", Contractor: "worked for a party." }),
    ],
    people: [
      person("a1", "Mara", 1, "Outside", "10:30 AM", "Neighbor"),
      person("a2", "Theo", 2, "Inside", "10:30 AM", "Neighbor"),
      person("a3", "June", 3, "Outside", "1:15 PM", "Neighbor"),
      person("a4", "Omar", 4, "Outside", "10:30 AM", "Employee"),
      person("a5", "Felix", 5, "Inside", "1:15 PM", "Employee"),
      person("a6", "Nia", 6, "Outside", "3:40 PM", "Contractor"),
      person("a7", "Ruth", 7, "Inside", "3:40 PM", "Neighbor"),
      person("a8", "Kenji", 8, "Inside", "10:30 AM", "Contractor"),
      person("a9", "Asha", 9, "Outside", "1:15 PM", "Employee"),
    ],
  },
  {
    id: "parking-lot-bump",
    title: "The Parking Lot Bump",
    sentence: "Two cars had a minor collision while leaving a grocery store parking lot.",
    clues: [
      clue("place", "North exit", "The witness was near the north exit.", { "South exit": "was near the south exit.", Store: "was inside the store." }),
      clue("time", "4:20 PM", "The witness was there before 5:00 PM.", { "5:10 PM": "arrived after 5:00 PM.", "6:00 PM": "arrived after 5:00 PM." }),
      clue("role", "Customer", "The witness was a customer.", { Employee: "was an employee.", "Delivery driver": "was making a delivery." }),
    ],
    people: [
      person("b1", "Imani", 10, "North exit", "4:20 PM", "Customer"),
      person("b2", "Leo", 11, "South exit", "4:20 PM", "Customer"),
      person("b3", "Sana", 12, "North exit", "5:10 PM", "Customer"),
      person("b4", "Miles", 2, "North exit", "4:20 PM", "Employee"),
      person("b5", "Priya", 3, "Store", "4:20 PM", "Customer"),
      person("b6", "Dante", 4, "South exit", "6:00 PM", "Delivery driver"),
      person("b7", "Elena", 5, "Store", "5:10 PM", "Employee"),
      person("b8", "Hugo", 6, "North exit", "6:00 PM", "Delivery driver"),
      person("b9", "Mae", 7, "South exit", "5:10 PM", "Customer"),
    ],
  },
  {
    id: "scuffed-rental",
    title: "The Scuffed Rental",
    sentence: "A renter returned a studio with a deep scrape across the wood floor.",
    clues: [
      clue("place", "Hallway", "The witness was in the hallway.", { Studio: "was inside the studio.", Courtyard: "was in the courtyard." }),
      clue("time", "Move-out day", "The witness was present on move-out day.", { "Day before": "was there the day before.", "Day after": "was there the day after." }),
      clue("role", "Building visitor", "The witness was neither the renter nor the owner.", { Renter: "was the renter.", Owner: "was the owner." }),
    ],
    people: [
      person("c1", "Noor", 8, "Hallway", "Move-out day", "Building visitor"),
      person("c2", "Caleb", 9, "Studio", "Move-out day", "Building visitor"),
      person("c3", "Lina", 10, "Hallway", "Day before", "Building visitor"),
      person("c4", "Arun", 11, "Hallway", "Move-out day", "Renter"),
      person("c5", "Tessa", 12, "Courtyard", "Move-out day", "Owner"),
      person("c6", "Gabe", 1, "Studio", "Day after", "Renter"),
      person("c7", "Zara", 2, "Courtyard", "Day before", "Building visitor"),
      person("c8", "Wes", 3, "Hallway", "Day after", "Owner"),
      person("c9", "Mina", 4, "Studio", "Day before", "Owner"),
    ],
  },
  {
    id: "missing-parcel",
    title: "The Missing Parcel",
    sentence: "A shop and a customer disagreed about where a parcel had been delivered.",
    clues: [
      clue("place", "Front desk", "The witness was at the front desk.", { Lobby: "was in the lobby.", "Side door": "was by the side door." }),
      clue("time", "2:05 PM", "The witness was there between 2:00 and 3:00 PM.", { "1:40 PM": "was there before 2:00 PM.", "3:20 PM": "was there after 3:00 PM." }),
      clue("role", "Visitor", "The witness was not handling the delivery.", { Courier: "was handling the delivery.", Clerk: "was working at the desk." }),
    ],
    people: [
      person("d1", "Jonah", 5, "Front desk", "2:05 PM", "Visitor"),
      person("d2", "Esme", 6, "Lobby", "2:05 PM", "Visitor"),
      person("d3", "Ravi", 7, "Front desk", "3:20 PM", "Visitor"),
      person("d4", "Cleo", 8, "Front desk", "2:05 PM", "Courier"),
      person("d5", "Bryn", 9, "Side door", "1:40 PM", "Clerk"),
      person("d6", "Amir", 10, "Lobby", "3:20 PM", "Courier"),
      person("d7", "Liv", 11, "Front desk", "1:40 PM", "Clerk"),
      person("d8", "Nico", 12, "Side door", "2:05 PM", "Visitor"),
      person("d9", "Gia", 1, "Lobby", "1:40 PM", "Clerk"),
    ],
  },
  {
    id: "broken-fence",
    title: "The Broken Fence",
    sentence: "A shared backyard fence was damaged during a weekend landscaping job.",
    clues: [
      clue("place", "Backyard", "The witness was in the backyard.", { Driveway: "was in the driveway.", Kitchen: "was inside the kitchen." }),
      clue("time", "Saturday", "The witness was there on Saturday.", { Friday: "was there on Friday.", Sunday: "was there on Sunday." }),
      clue("role", "Neighbor", "The witness was not part of the work crew.", { Landscaper: "was part of the work crew.", Homeowner: "was one of the homeowners." }),
    ],
    people: [
      person("e1", "Alma", 2, "Backyard", "Saturday", "Neighbor"),
      person("e2", "Remy", 3, "Driveway", "Saturday", "Neighbor"),
      person("e3", "Sol", 4, "Backyard", "Sunday", "Neighbor"),
      person("e4", "Keira", 5, "Backyard", "Saturday", "Landscaper"),
      person("e5", "Pavel", 6, "Kitchen", "Saturday", "Homeowner"),
      person("e6", "Yara", 7, "Driveway", "Friday", "Landscaper"),
      person("e7", "Bo", 8, "Kitchen", "Sunday", "Neighbor"),
      person("e8", "Anika", 9, "Backyard", "Friday", "Homeowner"),
      person("e9", "Luis", 10, "Driveway", "Sunday", "Homeowner"),
    ],
  },
  {
    id: "cafe-spill",
    title: "The Café Spill",
    sentence: "A customer slipped near a recently mopped area in a neighborhood café.",
    clues: [
      clue("place", "Counter", "The witness was near the counter.", { Patio: "was on the patio.", Restroom: "was near the restroom." }),
      clue("time", "8:45 AM", "The witness was there before 9:00 AM.", { "9:10 AM": "arrived after 9:00 AM.", "10:00 AM": "arrived after 9:00 AM." }),
      clue("role", "Customer", "The witness was a customer.", { Barista: "worked at the café.", Vendor: "was making a business visit." }),
    ],
    people: [
      person("f1", "Iris", 11, "Counter", "8:45 AM", "Customer"),
      person("f2", "Dev", 12, "Patio", "8:45 AM", "Customer"),
      person("f3", "Luca", 1, "Counter", "9:10 AM", "Customer"),
      person("f4", "Suki", 2, "Counter", "8:45 AM", "Barista"),
      person("f5", "Evan", 3, "Restroom", "10:00 AM", "Customer"),
      person("f6", "Maya", 4, "Patio", "9:10 AM", "Vendor"),
      person("f7", "Tariq", 5, "Restroom", "8:45 AM", "Barista"),
      person("f8", "Opal", 6, "Counter", "10:00 AM", "Vendor"),
      person("f9", "Ben", 7, "Patio", "9:10 AM", "Barista"),
    ],
  },
  {
    id: "painted-porch",
    title: "The Painted Porch",
    sentence: "A homeowner and a contractor disagreed about when porch paint began to peel.",
    clues: [
      clue("place", "Porch", "The witness inspected the porch.", { Garage: "inspected the garage.", Office: "remained in the office." }),
      clue("time", "Tuesday", "The witness visited on Tuesday.", { Monday: "visited on Monday.", Wednesday: "visited on Wednesday." }),
      clue("role", "Supplier", "The witness worked for neither side.", { Homeowner: "was the homeowner.", Contractor: "was the contractor." }),
    ],
    people: [
      person("g1", "Farah", 8, "Porch", "Tuesday", "Supplier"),
      person("g2", "Jules", 9, "Garage", "Tuesday", "Supplier"),
      person("g3", "Chen", 10, "Porch", "Monday", "Supplier"),
      person("g4", "Rosa", 11, "Porch", "Tuesday", "Contractor"),
      person("g5", "Samir", 12, "Office", "Tuesday", "Homeowner"),
      person("g6", "Nell", 1, "Garage", "Wednesday", "Contractor"),
      person("g7", "Micah", 2, "Office", "Monday", "Supplier"),
      person("g8", "Ada", 3, "Porch", "Wednesday", "Homeowner"),
      person("g9", "Rico", 4, "Garage", "Monday", "Homeowner"),
    ],
  },
  {
    id: "late-night-noise",
    title: "The Late-Night Noise",
    sentence: "Neighbors disagreed about loud equipment running behind a small workshop.",
    clues: [
      clue("place", "Alley", "The witness was in the alley.", { Workshop: "was inside the workshop.", Street: "was on the street." }),
      clue("time", "9:15 PM", "The witness heard the noise after 9:00 PM.", { "7:30 PM": "left before 9:00 PM.", "8:40 PM": "left before 9:00 PM." }),
      clue("role", "Passerby", "The witness was not connected to either neighbor.", { Neighbor: "was one of the neighbors.", Employee: "worked at the workshop." }),
    ],
    people: [
      person("h1", "Tobin", 5, "Alley", "9:15 PM", "Passerby"),
      person("h2", "Mei", 6, "Street", "9:15 PM", "Passerby"),
      person("h3", "Zane", 7, "Alley", "8:40 PM", "Passerby"),
      person("h4", "Lara", 8, "Alley", "9:15 PM", "Neighbor"),
      person("h5", "Kofi", 9, "Workshop", "9:15 PM", "Employee"),
      person("h6", "Ines", 10, "Street", "7:30 PM", "Neighbor"),
      person("h7", "Art", 11, "Workshop", "8:40 PM", "Passerby"),
      person("h8", "Dima", 12, "Alley", "7:30 PM", "Employee"),
      person("h9", "Jo", 1, "Street", "8:40 PM", "Employee"),
    ],
  },
  {
    id: "cracked-kettle",
    title: "The Cracked Kettle",
    sentence: "A new electric kettle cracked during its first week of use.",
    clues: [
      clue("place", "Returns desk", "The witness was at the returns desk.", { Showroom: "was in the showroom.", Stockroom: "was in the stockroom." }),
      clue("time", "11:25 AM", "The witness was there before noon.", { "12:20 PM": "arrived after noon.", "2:10 PM": "arrived after noon." }),
      clue("role", "Customer", "The witness did not work for the store or maker.", { Employee: "worked for the store.", "Maker rep": "worked for the maker." }),
    ],
    people: [
      person("i1", "Greta", 2, "Returns desk", "11:25 AM", "Customer"),
      person("i2", "Hadi", 3, "Showroom", "11:25 AM", "Customer"),
      person("i3", "Willa", 4, "Returns desk", "12:20 PM", "Customer"),
      person("i4", "Moss", 5, "Returns desk", "11:25 AM", "Employee"),
      person("i5", "Rhea", 6, "Stockroom", "2:10 PM", "Maker rep"),
      person("i6", "Pio", 7, "Showroom", "12:20 PM", "Employee"),
      person("i7", "Neve", 8, "Stockroom", "11:25 AM", "Customer"),
      person("i8", "Aziz", 9, "Returns desk", "2:10 PM", "Maker rep"),
      person("i9", "Fern", 10, "Showroom", "2:10 PM", "Maker rep"),
    ],
  },
  {
    id: "missed-tune-up",
    title: "The Missed Tune-Up",
    sentence: "A bicycle owner and a repair shop disagreed about a missed service appointment.",
    clues: [
      clue("place", "Service desk", "The witness was at the service desk.", { Sidewalk: "was outside on the sidewalk.", Workshop: "was in the workshop." }),
      clue("time", "3:00 PM", "The witness was there at the appointment time.", { "2:30 PM": "was there before the appointment.", "3:45 PM": "arrived after the appointment." }),
      clue("role", "Walk-in customer", "The witness had no scheduled appointment.", { Mechanic: "worked at the shop.", "Scheduled customer": "had a scheduled appointment." }),
    ],
    people: [
      person("j1", "Enzo", 11, "Service desk", "3:00 PM", "Walk-in customer"),
      person("j2", "Kira", 12, "Sidewalk", "3:00 PM", "Walk-in customer"),
      person("j3", "Nolan", 1, "Service desk", "3:45 PM", "Walk-in customer"),
      person("j4", "Salma", 2, "Service desk", "3:00 PM", "Mechanic"),
      person("j5", "Otis", 3, "Workshop", "2:30 PM", "Scheduled customer"),
      person("j6", "Vera", 4, "Sidewalk", "3:45 PM", "Mechanic"),
      person("j7", "Jae", 5, "Workshop", "3:00 PM", "Walk-in customer"),
      person("j8", "Elsa", 6, "Service desk", "2:30 PM", "Scheduled customer"),
      person("j9", "Mo", 7, "Sidewalk", "2:30 PM", "Scheduled customer"),
    ],
  },
  {
    id: "market-payment",
    title: "The Market Payment",
    sentence: "A market vendor and a shopper disagreed about whether a payment was completed.",
    clues: [
      clue("place", "Produce stall", "The witness was at the produce stall.", { Bakery: "was at the bakery stall.", Entrance: "was by the market entrance." }),
      clue("time", "12:10 PM", "The witness was there shortly after noon.", { "11:40 AM": "left before noon.", "1:30 PM": "arrived much later." }),
      clue("role", "Nearby shopper", "The witness was not part of the sale.", { Vendor: "was the vendor.", Buyer: "was the buyer." }),
    ],
    people: [
      person("k1", "Cora", 8, "Produce stall", "12:10 PM", "Nearby shopper"),
      person("k2", "Hamid", 9, "Bakery", "12:10 PM", "Nearby shopper"),
      person("k3", "Penny", 10, "Produce stall", "1:30 PM", "Nearby shopper"),
      person("k4", "Rami", 11, "Produce stall", "12:10 PM", "Vendor"),
      person("k5", "Lea", 12, "Entrance", "11:40 AM", "Buyer"),
      person("k6", "Drew", 1, "Bakery", "1:30 PM", "Vendor"),
      person("k7", "Nami", 2, "Entrance", "12:10 PM", "Nearby shopper"),
      person("k8", "Ivan", 3, "Produce stall", "11:40 AM", "Buyer"),
      person("k9", "Faye", 4, "Bakery", "11:40 AM", "Buyer"),
    ],
  },
  {
    id: "lost-notebook",
    title: "The Lost Notebook",
    sentence: "Two library visitors each believed a notebook left on a table belonged to them.",
    clues: [
      clue("place", "Reading room", "The witness was in the reading room.", { Lobby: "was in the lobby.", Courtyard: "was in the courtyard." }),
      clue("time", "Closing time", "The witness stayed until closing time.", { "One hour early": "left an hour early.", "After closing": "arrived after closing." }),
      clue("role", "Library volunteer", "The witness was not claiming the notebook.", { Claimant: "was claiming the notebook.", Librarian: "was handling the report." }),
    ],
    people: [
      person("l1", "Ari", 5, "Reading room", "Closing time", "Library volunteer"),
      person("l2", "Mabel", 6, "Lobby", "Closing time", "Library volunteer"),
      person("l3", "Rohan", 7, "Reading room", "One hour early", "Library volunteer"),
      person("l4", "Zoe", 8, "Reading room", "Closing time", "Claimant"),
      person("l5", "Malik", 9, "Courtyard", "After closing", "Librarian"),
      person("l6", "Eli", 10, "Lobby", "One hour early", "Claimant"),
      person("l7", "Pia", 11, "Courtyard", "Closing time", "Library volunteer"),
      person("l8", "Tomas", 12, "Reading room", "After closing", "Librarian"),
      person("l9", "Ayana", 1, "Lobby", "After closing", "Claimant"),
    ],
  },
];

export function matchesCase(caseData, candidate) {
  return caseData.clues.every((item) => candidate.facts[item.key] === item.value);
}

export function getAnswer(caseData) {
  return caseData.people.find((candidate) => matchesCase(caseData, candidate));
}

export function getConflict(caseData, candidate) {
  const failed = caseData.clues.find((item) => candidate.facts[item.key] !== item.value);
  if (!failed) return null;
  return failed.conflicts[candidate.facts[failed.key]] || `has ${candidate.facts[failed.key].toLowerCase()}.`;
}

export function validateCases(caseDeck = cases) {
  return caseDeck.map((caseData) => ({
    id: caseData.id,
    matches: caseData.people.filter((candidate) => matchesCase(caseData, candidate)).length,
  }));
}
