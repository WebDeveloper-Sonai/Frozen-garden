// Frozen Garden browser demo data store.
// Shared by public booking and staff screens. Values remain in LocalStorage only.
(function () {
  const PREFIX = "fg:";

  const seed = {
    reservations: [
      { id: "FG-1048", name: "Sonal Mehta", room: "Garden Suite", checkIn: "2026-12-06", checkOut: "2026-12-09", status: "Confirmed", total: 37500 },
      { id: "FG-1049", name: "Arjun Kapoor", room: "Forest Villa", checkIn: "2026-12-06", checkOut: "2026-12-08", status: "Check-in pending", total: 37800 },
      { id: "FG-1050", name: "Priya Raman", room: "Garden Pavilion", checkIn: "2026-12-06", checkOut: "2026-12-10", status: "Confirmed", total: 39200 }
    ],
    guests: [
      { id: "GST-001", name: "Sonal Mehta", email: "sonal@example.demo", phone: "+91 98765 12048", loyalty: "Garden Gold" },
      { id: "GST-002", name: "Arjun Kapoor", email: "arjun@example.demo", phone: "+91 98765 12049", loyalty: "Member" },
      { id: "GST-003", name: "Priya Raman", email: "priya@example.demo", phone: "+91 98765 12050", loyalty: "Garden Silver" }
    ],
    rooms: [
      { id: "RM-204", name: "Garden Suite", status: "Reserved", building: "Garden Wing" },
      { id: "RM-208", name: "Garden Suite", status: "Available", building: "Garden Wing" },
      { id: "RM-112", name: "Garden Pavilion", status: "Occupied", building: "Pool Wing" },
      { id: "V-08", name: "Forest Villa", status: "Maintenance", building: "Forest Villas" }
    ],
    tasks: [
      { id: "TSK-001", title: "Inspect Garden Suite 204", department: "Housekeeping", priority: "High", status: "Open" },
      { id: "TSK-002", title: "Receive linen supplier order", department: "Inventory", priority: "Medium", status: "Open" },
      { id: "TSK-003", title: "Prepare 48-cover wedding dinner", department: "Restaurant", priority: "High", status: "Open" }
    ]
  };

  function initialize() {
    Object.entries(seed).forEach(([collection, records]) => {
      if (!localStorage.getItem(PREFIX + collection)) {
        localStorage.setItem(PREFIX + collection, JSON.stringify(records));
      }
    });
  }

  function get(collection) {
    initialize();
    try {
      return JSON.parse(localStorage.getItem(PREFIX + collection) || "[]");
    } catch (error) {
      return [];
    }
  }

  function add(collection, record) {
    const records = get(collection);
    records.unshift(record);
    localStorage.setItem(PREFIX + collection, JSON.stringify(records));
    return record;
  }

  function update(collection, id, changes) {
    const records = get(collection).map((record) =>
      record.id === id ? { ...record, ...changes } : record
    );
    localStorage.setItem(PREFIX + collection, JSON.stringify(records));
  }

  function reset() {
    Object.entries(seed).forEach(([collection, records]) => {
      localStorage.setItem(PREFIX + collection, JSON.stringify(records));
    });
  }

  window.FrozenGardenData = { get, add, update, reset, initialize };
  initialize();
})();
