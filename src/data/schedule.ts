
import { Bot, Rocket } from "lucide-react";

export const scheduleInfo = {
  dates: "20–21 February 2027",
  duration: "2 Days",
  venue: "TKM College of Engineering, Kollam",
};

export const scheduleDays = [
  {
    id: "day-1",
    day: "DAY 01",
    date: "20 February 2027",
    title: "Innovation Begins",
    description:
      "Inauguration, project exhibitions, Hireathon challenges, robotics competitions and cultural activities.",
    icon: Rocket,
    events: [
      {
        id: "d1-inauguration",
        time: "09:00 AM",
        title: "Inauguration",
        description:
          "Official inauguration in the presence of the Principal, Vice Principal, faculty coordinators, chief guest and special guests.",
        venue: "APJ Hall",
        category: "Ceremony",
      },
      {
        id: "d1-startup-expo",
        time: "10:00 AM – 05:00 PM",
        title: "Project Expo – Startups",
        description:
          "Startup and product exhibition with online and spot registration.",
        venue: "Auditorium",
        category: "Exhibition",
      },
      {
        id: "d1-software-hireathon",
        time: "10:00 AM – 05:00 PM",
        title: "Hireathon – Software",
        description:
          "Software challenge involving participating companies. The Computer Science faculty will monitor the event.",
        venue: "CS Software Lab",
        category: "Hireathon",
      },
      {
        id: "d1-robotics-morning",
        time: "10:00 AM – 12:30 PM",
        title: "8 kg RoboWar and Line Follower",
        description:
          "Robotics competitions featuring 8 kg RoboWar and Line Follower.",
        category: "Competition",
      },
      {
        id: "d1-hireathon-hardware",
        time: "01:30 PM",
        title: "Hireathon – Hardware + Software (Beginning)",
        description:
          "Hardware and software challenge. Components will be provided by the Computer Science Department.",
        venue: "APJ Hall",
        category: "Hireathon",
      },
      {
        id: "d1-robotics-afternoon",
        time: "02:00 PM – 04:00 PM",
        title: "1 kg RoboWar with Weapons and RoboSoccer",
        description:
          "Robotics competitions. The event plan specifies arrangements similar to the 8 kg RoboWar and Line Follower events.",
        venue: "APJ Park or in front of EEE Department",
        category: "Competition",
      },
      // {
      //   id: "d1-robotic-show",
      //   time: "03:00 PM",
      //   title: "Robotic Show",
      //   description: "Robotic demonstration.",
      //   venue: "CP",
      //   category: "Showcase",
      // },
      {
        id: "d1-prize",
        time: "04:30 PM",
        title: "Prize Distribution",
        description: "Prize distribution.",
        category: "Ceremony",
      },
      {
        id: "d1-results",
        time: "06:00 PM",
        title: "Competition Results Published",
        description:
          "Release of all competition results on the K-ROC '27 website.",
        category: "Announcement",
      },
    ],
  },
  {
    id: "day-2",
    day: "DAY 02",
    date: "21 February 2027",
    title: "Innovation Continues",
    description:
      "Student project exhibitions, robotic demonstrations, RC car racing and Hireathon evaluation.",
    icon: Bot,
    events: [
      {
        id: "d2-student-expo",
        time: "09:00 AM – 12:30 PM",
        title: "Project Expo – School and College Students",
        description:
          "Student project exhibition for school and college participants.",
        category: "Exhibition",
      },
      // {
      //   id: "d2-robotic-show",
      //   time: "12:30 PM",
      //   title: "Robotic Show",
      //   description: "Robotic demonstration",
      //   category: "Showcase",
      // },
      {
        id: "d2-hireathon-evaluation",
        time: "02:30 PM – 05:30 PM",
        title: "Hireathon Evaluation",
        description:
          "Evaluation of participating teams. Each team is allocated a maximum of 10 minutes for presentation and Q&A.",
        category: "Hireathon",
      },
      {
        id: "d2-results",
        time: "06:00 PM",
        title: "Hireathon and Result Announcement",
        description:
          "Announcement of Hireathon results.",
        category: "Ceremony",
      },
    ],
  },
];
