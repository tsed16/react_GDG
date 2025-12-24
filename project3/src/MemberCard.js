function MemberCard(props) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", width: "200px" }}>
      <img src={props.photo} alt={props.name} width="100" />
      <h3>{props.name}</h3>
      <p><strong>Role:</strong> {props.role}</p>
      <p>{props.bio}</p>
    </div>
  );
}

export default MemberCard;
