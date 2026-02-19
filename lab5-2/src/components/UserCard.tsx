import type { User } from "../types";

interface UserCardProps {
  user: User;
  children?: React.ReactNode;
}

const UserCard = ({ user, children }: UserCardProps) => {
  return (
    <div style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8, marginBottom: 10 }}>
      <h3>{user.name}</h3>
      <p>{user.email} | Age: {user.age}</p>
      {children}
    </div>
  );
};

export default UserCard;
