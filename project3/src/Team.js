import MemberCard from "./MemberCard";

function Team() {
  const members = [
    {
      name: "Alice",
      role: "Frontend Developer",
      photo: "https://via.placeholder.com/100",
      bio: "Loves building user interfaces."
    },
    {
      name: "Bob",
      role: "Backend Developer",
      photo: "https://via.placeholder.com/100",
      bio: "Enjoys working with servers and databases."
    }
  ];

  return (
    <div>
      <h2>Our Team</h2>

      {members.map((member, index) => (
        <MemberCard
          key={index}
          name={member.name}
          role={member.role}
          photo={member.photo}
          bio={member.bio}
        />
      ))}
    </div>
  );
}

export default Team;
