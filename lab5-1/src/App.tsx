import "./App.css";
import type { Skill, User } from "./types";
import UserCard from "./components/UserCard";
import SkillList from "./components/SkillList";

function App() {
  const user: User = {
    name: "Alima",
    email: "alima@mail.com",
    age: 19,
  };

  const skills: Skill[] = [
    { id: 1, name: "React", level: "Intermediate" },
    { id: 2, name: "TypeScript", level: "Beginner" },
    { id: 3, name: "Git", level: "Expert" },
  ];

  return (
    <>
      <UserCard user={user} isActive>
        <p><strong>Status:</strong> Active student</p>
      </UserCard>

      <h3>Skills</h3>
      <SkillList skills={skills} />
    </>
  );
}

export default App;

