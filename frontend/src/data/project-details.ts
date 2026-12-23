import type { ProjectDetailContent } from "@/types/content";

/** Fallback for a project without its own entry. */
export const defaultProjectDetail: ProjectDetailContent = {
  info: [],
  blocks: [],
};

/** Case study content per project, keyed by the project slug. Edit in the admin panel. */
export const projectDetails: Record<string, ProjectDetailContent> = {
  "apex-research-trading-signals-app": {
    "info": [
      {
        "title": "Client",
        "text": "Apex Research. Owner: Sumit Waghmare"
      },
      {
        "title": "About Project",
        "text": "Mobile app for trading signals, used by 5,000+ people"
      },
      {
        "title": "Deliverables",
        "text": "Android and iOS app, signal delivery, user accounts"
      },
      {
        "title": "Our Role",
        "text": "App design and development"
      }
    ],
    "blocks": [
      {
        "type": "text",
        "title": "The Brief",
        "paragraphs": [
          "Apex Research gives traders clear trading signals. They needed a mobile app that delivers each signal to the user quickly and keeps working smoothly as the number of users grows.",
          "The app is live and used by more than 5,000 people."
        ]
      },
      {
        "type": "text",
        "title": "What we built",
        "paragraphs": [
          "A mobile app where users sign in, receive signals as they are published and read the details of each one. The same app serves a growing user base without slowing down.",
          "The company also runs its own website at apexedge.co.in."
        ]
      },
      {
        "type": "text",
        "title": "Result",
        "paragraphs": [
          "More than 5,000 users now rely on the app for their trading signals."
        ]
      }
    ]
  },
  "optitrade-pro": {
    "info": [
      {
        "title": "Client",
        "text": "Optitrade Pro Services. Owner: Adithya Manoj Rathi"
      },
      {
        "title": "About Project",
        "text": "Website and trading app for Optitrade Pro Services"
      },
      {
        "title": "Deliverables",
        "text": "Business website, mobile app (in progress)"
      },
      {
        "title": "Our Role",
        "text": "Web development, app development"
      }
    ],
    "blocks": [
      {
        "type": "text",
        "title": "The Brief",
        "paragraphs": [
          "Optitrade Pro Services needed a professional website to present the business and a mobile app that delivers trading signals to its users, working on the same lines as a signals app we had already built."
        ]
      },
      {
        "type": "text",
        "title": "What we built",
        "paragraphs": [
          "The website is live at optitradeproservices.com. We are currently building the mobile app that will deliver signals to the company's users."
        ]
      },
      {
        "type": "text",
        "title": "Status",
        "paragraphs": [
          "Website delivered. Mobile app under development."
        ]
      }
    ]
  },
  "tractor-finance-crm": {
    "info": [
      {
        "title": "Client",
        "text": "Kubota Tractor. Owner: Aabhasaheb"
      },
      {
        "title": "About Project",
        "text": "CRM for a tractor finance business, used by 12,000+ users"
      },
      {
        "title": "Deliverables",
        "text": "Web CRM, mobile app for service engineers"
      },
      {
        "title": "Our Role",
        "text": "CRM design, web and mobile development"
      }
    ],
    "blocks": [
      {
        "type": "text",
        "title": "The Brief",
        "paragraphs": [
          "A business that provides loans and related services to farmers for buying tractors (Kubota) needed one system to manage customers, loan applications and service requests across about 30 branches.",
          "Its service engineers also needed a mobile app to work in the field."
        ]
      },
      {
        "type": "text",
        "title": "What we built",
        "paragraphs": [
          "A CRM that gives each branch one place to follow customers and loans, and a mobile app for the service engineers to view and update their work on the go.",
          "The system supports around 12,000 users."
        ]
      },
      {
        "type": "text",
        "title": "Result",
        "paragraphs": [
          "About 30 branches work from the same CRM, and the service team has a mobile app built for field work."
        ]
      }
    ]
  },
  "chat-panel-and-pms": {
    "info": [
      {
        "title": "About Project",
        "text": "Internal communication and project management software"
      },
      {
        "title": "Deliverables",
        "text": "Chat panel, project management system (PMS)"
      },
      {
        "title": "Our Role",
        "text": "Design and development"
      }
    ],
    "blocks": [
      {
        "type": "text",
        "title": "The Brief",
        "paragraphs": [
          "Teams that talk in one place and track work in another lose time. This project brings internal communication and project management into one system."
        ]
      },
      {
        "type": "text",
        "title": "What we built",
        "paragraphs": [
          "A chat panel for day-to-day team communication and a project management system (PMS) to plan tasks, owners and deadlines."
        ]
      }
    ]
  },
  "esign-portal": {
    "info": [
      {
        "title": "About Project",
        "text": "B2B eSign platform for creating and signing documents"
      },
      {
        "title": "Deliverables",
        "text": "Web portal, document creation and signing flow, Surepass API integration"
      },
      {
        "title": "Our Role",
        "text": "Design, development and API integration"
      }
    ],
    "blocks": [
      {
        "type": "text",
        "title": "The Brief",
        "paragraphs": [
          "Businesses needed a portal where their users can create an eSign request for a paper or document and have it signed online, instead of printing and posting it."
        ]
      },
      {
        "type": "text",
        "title": "What we built",
        "paragraphs": [
          "A B2B portal where users create eSign requests for their documents. Signing is handled through the third-party Surepass API."
        ]
      }
    ]
  }
};
