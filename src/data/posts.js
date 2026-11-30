export const posts = [
  {
    slug: "designing-multi-tenant-school-erp",
    topic: "System design",
    art: "system",
    title: "Designing a school ERP around roles and workflows",
    summary: "How to draw the boundaries between schools, permissions, and day-to-day workflows before building the dashboard.",
    project: "instierp",
    sections: [
      {
        title: "Start with the school day",
        paragraphs: [
          "InstiERP brings attendance, exams, fees, and parent access into the same system. A useful starting point is to follow one task from beginning to end. For attendance, a teacher needs the correct class and date, an administrator needs a way to handle corrections, and a parent needs to know when the record is ready to view.",
          "Mapping that sequence reveals information the first mockup may miss. A blank record, a recorded absence, and a record pending correction should have distinct meanings in both the interface and the data model.",
        ],
      },
      {
        title: "Give tenant and role separate jobs",
        paragraphs: [
          "The tenant sets the school boundary. A role defines what a person can do within that school. An administrator can have broad access in one school and none in the next, so a server should resolve both checks before reading or updating school data.",
          "Test that boundary with users from two schools and records with similar names. Include direct links, exports, and mobile API calls. Removing a button from a screen only changes who can see the button. The permissions check belongs where the request is handled.",
        ],
      },
      {
        title: "Make corrections visible",
        paragraphs: [
          "School records change after first entry. A practical correction workflow keeps the record, identifies the person who changed it, and makes updated information available to the people who rely on it. That matters for attendance histories and fee receipts alike. Build those paths into the earliest slice, while the team can still revisit how the underlying states fit together.",
        ],
      },
    ],
  },
  {
    slug: "designing-mobile-logistics-workflows",
    topic: "Mobile engineering",
    art: "mobile",
    title: "Designing a delivery flow for unreliable connections",
    summary: "What a rider app should show when an update is saved locally, still syncing, or confirmed by the server.",
    project: "turant-logistics",
    sections: [
      {
        title: "Separate the tap from the confirmation",
        paragraphs: [
          "Turant Logistics brings together consumer, rider, and admin interfaces. Think about a rider confirming delivery in an area with spotty reception. The app can acknowledge the tap immediately by showing that it saved the update on the device. It should reserve the confirmed delivery state for when the server accepts the update.",
          "Those two states answer different questions for the rider. They need to know whether they must repeat the action and whether the customer can already see it. An interface that exposes both states can answer those questions without requiring the rider to understand synchronization.",
        ],
      },
      {
        title: "Design retries around a single action",
        paragraphs: [
          "A network timeout gives the client incomplete information. The request may have reached the server before the response was lost. Reusing the original action identifier on retry gives the server a way to recognize the operation and return its existing result.",
          "Treat rejected updates separately from connectivity issues. A queued update can retry when the connection returns. A rejected state change should explain what happened and offer the next action, such as refreshing the assignment or contacting dispatch.",
        ],
      },
      {
        title: "Test on a route, not just at a desk",
        paragraphs: [
          "Start an update, disconnect the device, reopen the app, and reconnect. Observe what the rider, customer, and dispatcher each see. Include an assignment change made while the rider is offline. The field test should make it clear when the app will keep working and when it needs a person to resolve a conflict.",
        ],
      },
    ],
  },
  {
    slug: "using-schema-diagrams-to-review-mongodb-models",
    topic: "Developer tooling",
    art: "database",
    title: "Using schema diagrams to review MongoDB models",
    summary: "A practical way to read model relationships and spot where a diagram needs the code beside it.",
    project: "mongodb-models-visualizer",
    sections: [
      {
        title: "Pick one relationship to review",
        paragraphs: [
          "The MongoDB Models Visualizer package turns model definitions into a diagram. To use one in a review, start with a question. For example, how does a reader move from an order to its customer and line items? Following that one path is easier than trying to understand every collection at once.",
          "Look for repeated references, nested objects, and names that hide the direction of a relationship. A diagram can surface places where two developers could read the same field differently. Use those moments to clarify naming or document ownership in the model.",
        ],
      },
      {
        title: "Read the diagram beside the code",
        paragraphs: [
          "A reference drawn between two models describes a relationship in the schema. Read the corresponding creation and deletion paths to see how the application handles that relationship. Check the queries too. A connection that looks simple in a diagram may require joins, separate reads, or a different index for the common access pattern.",
          "For a schema change, compare the before and after diagrams and identify which consumers need to change. An extra field may be easy to introduce. Replacing a reference with embedded data also raises questions about backfills and which copy subsequent writes should update.",
        ],
      },
      {
        title: "Keep a small artifact with the change",
        paragraphs: [
          "Generate the diagram close to the code you’re reviewing and attach the relevant piece to the review. Use the commit or package version in the description so teammates can recreate it later. That turns the diagram into something a reviewer can verify when the models evolve.",
        ],
      },
    ],
  },
];
