export default {
  name: "LearnSpace",
  heading: "Course classroom",
  blurb:
    "Publish courses, study lessons and track each learner’s progress independently.",
  parent: "course",
  item: "lesson",
  P: "courses",
  I: "lessons",
  groupFields: {
    title: "Accessible interfaces",
    instructor: "Hani",
  },
  fields: {
    title: "Keyboard basics",
    content:
      "Use Tab to move between controls. A visible focus ring helps you keep your place.",
    minutes: "10",
  },
  states: ["Not started", "Studying", "Completed"],
  question: "Explain the main ideas in these lessons.",
};
