const employees = [
  {
    "id": 1,
    "name": "Rahul",
    "email": "employee1@example.com",
    "password": "1234",
    "taskCount": { "active": 1, "newTask": 1, "completed": 1, "failed": 1 },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Database Migration",
        "taskDescription": "Migrate the legacy user database to the new PostgreSQL instance.",
        "taskDate": "2026-05-28",
        "category": "Development"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "UI Bug Fix",
        "taskDescription": "Fix the alignment issue on the login page button.",
        "taskDate": "2026-05-25",
        "category": "Design"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "API Integration",
        "taskDescription": "Integrate third-party payment gateway API.",
        "taskDate": "2026-05-22",
        "category": "Development"
      }
    ]
  },
  {
    "id": 2,
    "name": "Mayank",
    "email": "employee2@example.com",
    "password": "1234",
    "taskCount": { "active": 2, "newTask": 1, "completed": 1, "failed": 1 },
    "tasks": [
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Client Onboarding",
        "taskDescription": "Conduct the initial kickoff meeting with the Acme Corp team.",
        "taskDate": "2026-05-27",
        "category": "Management"
      },
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Prepare Q2 Report",
        "taskDescription": "Compile financial performance metrics for the second quarter.",
        "taskDate": "2026-06-01",
        "category": "Finance"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Team Sync",
        "taskDescription": "Weekly alignment meeting with the design and dev teams.",
        "taskDate": "2026-05-26",
        "category": "Management"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Server Audit",
        "taskDescription": "Perform a security compliance check on the production server.",
        "taskDate": "2026-05-20",
        "category": "DevOps"
      }
    ]
  },
  {
    "id": 3,
    "name": "Vishal",
    "email": "employee3@example.com",
    "password": "1234",
    "taskCount": { "active": 2, "newTask": 1, "completed": 1, "failed": 0 },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Design Hero Banner",
        "taskDescription": "Create a new hero section graphic for the summer product launch.",
        "taskDate": "2026-05-29",
        "category": "Design"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Update Style Guide",
        "taskDescription": "Add the new typography rules to the shared Figma library.",
        "taskDate": "2026-05-24",
        "category": "Design"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Review Wireframes",
        "taskDescription": "Go over the checkout flow wireframes with the product manager.",
        "taskDate": "2026-05-27",
        "category": "Research"
      }
    ]
  },
  {
    "id": 4,
    "name": "Aniket",
    "email": "employee4@example.com",
    "password": "1234",
    "taskCount": { "active": 3, "newTask": 2, "completed": 1, "failed": 1 },
    "tasks": [
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Code Review",
        "taskDescription": "Review pull requests for the authentication module.",
        "taskDate": "2026-05-27",
        "category": "Development"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Setup CI/CD Pipeline",
        "taskDescription": "Configure GitHub Actions for automated testing and deployment.",
        "taskDate": "2026-05-23",
        "category": "DevOps"
      },
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Optimize Assets",
        "taskDescription": "Compress images and minify scripts to improve page load speed.",
        "taskDate": "2026-05-30",
        "category": "Development"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Fix Memory Leak",
        "taskDescription": "Investigate and resolve the memory leak reported in node server.",
        "taskDate": "2026-05-19",
        "category": "DevOps"
      },
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Write Unit Tests",
        "taskDescription": "Increase test coverage for the payment helper functions.",
        "taskDate": "2026-05-29",
        "category": "Testing"
      }
    ]
  },
  {
    "id": 5,
    "name": "Anish",
    "email": "employee5@example.com",
    "password": "1234",
    "taskCount": { "active": 2, "newTask": 1, "completed": 1, "failed": 0 },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Marketing Campaign",
        "taskDescription": "Draft the copy for the upcoming email marketing blast.",
        "taskDate": "2026-05-28",
        "category": "Marketing"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Social Media Schedule",
        "taskDescription": "Queue up posts for next week on LinkedIn and Twitter.",
        "taskDate": "2026-05-25",
        "category": "Marketing"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "SEO Keyword Research",
        "taskDescription": "Identify high-ranking keywords for the new blog posts.",
        "taskDate": "2026-05-27",
        "category": "Research"
      }
    ]
  }
];

const admin = [
  {
    "id": 1,
    "name": "Rishab",
    "email": "admin@example.com",
    "password": "1234"
  }
]

export const setLocalStorage = ()=>{
    if(!localStorage.getItem('employees')){
      localStorage.setItem('employees', JSON.stringify(employees))
    }
    if(!localStorage.getItem('admin')){
      localStorage.setItem('admin', JSON.stringify(admin))
    }
    
}
export const getLocalStorage = ()=>{
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))
    //console.log((employees))
    //console.log((admin))
    return{employees, admin}
}