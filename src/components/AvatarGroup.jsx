function AvatarGroup() {
  const users = [
    "https://i.pravatar.cc/40?img=1",
    "https://i.pravatar.cc/40?img=2",
    "https://i.pravatar.cc/40?img=3",
    "https://i.pravatar.cc/40?img=4",
  ];

  return (
    <div className="avatar-group">
      
      {users.map((img, index) => (
        <img key={index} src={img} alt="" className="avatar" />
      ))}
      <div className="avatar more">3k+</div>

      <p className="text">Trusted by thousands of healthy families</p>
    </div>
  );
}

export default AvatarGroup;
