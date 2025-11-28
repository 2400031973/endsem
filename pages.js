import { departmentData } from "../data/department";

export default function Department({ department }) {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>{department.name}</h1>
      <h2 style={styles.subTitle}>{department.university}</h2>

      <p style={styles.description}>{department.description}</p>

      <h3 style={styles.heading}>Faculty Members</h3>
      <ul style={styles.list}>
        {department.faculty.map((member, index) => (
          <li key={index} style={styles.listItem}>
            <strong>{member.name}</strong> — {member.position}
          </li>
        ))}
      </ul>

      <h3 style={styles.heading}>Contact Information</h3>
      <p><b>Email:</b> {department.contact.email}</p>
      <p><b>Phone:</b> {department.contact.phone}</p>
      <p><b>Address:</b> {department.contact.address}</p>
    </div>
  );
}

export async function getStaticProps() {
  return {
    props: {
      department: departmentData, // static content fetched at build time
    },
  };
}

const styles = {
  container: {
    maxWidth: "900px",
    margin: "auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    fontSize: "32px",
    fontWeight: "bold",
  },
  subTitle: {
    fontSize: "20px",
    color: "#555",
  },
  description: {
    marginTop: "15px",
    fontSize: "18px",
  },
  heading: {
    marginTop: "25px",
    fontSize: "22px",
    fontWeight: "600",
  },
  list: {
    marginTop: "10px",
    paddingLeft: "20px",
  },
  listItem: {
    fontSize: "17px",
    marginBottom: "8px",
  },
};
