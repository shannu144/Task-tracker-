export const employees = [
    {
        id: 1,
        name: "Alice Johnson",
        role: "Frontend Developer",
        avatar: "https://ui-avatars.com/api/?name=Alice+Johnson&background=0D8ABC&color=fff",
    },
    {
        id: 2,
        name: "Bob Smith",
        role: "Backend Developer",
        avatar: "https://ui-avatars.com/api/?name=Bob+Smith&background=random",
    },
    {
        id: 3,
        name: "Charlie Brown",
        role: "Designer",
        avatar: "https://ui-avatars.com/api/?name=Charlie+Brown&background=random",
    },
    {
        id: 4,
        name: "Diana Prince",
        role: "Product Manager",
        avatar: "https://ui-avatars.com/api/?name=Diana+Prince&background=random",
    },
];

export const initialTasks = [
    {
        id: 1,
        title: "Design Homepage",
        description: "Create a high-fidelity mockup for the new homepage.",
        status: "Completed",
        assigneeId: 3,
        dueDate: "2023-10-25",
        priority: "High",
    },
    {
        id: 2,
        title: "Implement Auth API",
        description: "Setup JWT authentication endpoints.",
        status: "In Progress",
        assigneeId: 2,
        dueDate: "2023-10-28",
        priority: "High",
    },
    {
        id: 3,
        title: "Integrate Payment Gateway",
        description: "Connect Stripe API for subscription payments.",
        status: "Pending",
        assigneeId: 2,
        dueDate: "2023-11-05",
        priority: "Medium",
    },
    {
        id: 4,
        title: "Fix Navigation Bug",
        description: "Menu doesn't close on mobile click.",
        status: "Pending",
        assigneeId: 1,
        dueDate: "2023-10-30",
        priority: "Low",
    },
    {
        id: 5,
        title: "Write Documentation",
        description: "Update API docs for the new endpoints.",
        status: "In Progress",
        assigneeId: 4,
        dueDate: "2023-11-01",
        priority: "Medium",
    },
];
