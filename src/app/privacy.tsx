import { Link } from "expo-router";
import { StyleSheet, Text } from "react-native";

import { Card } from "../components/Card";
import { useAuth } from "../features/auth/AuthProvider";
import { colors } from "../theme";

// Data removal requests go to this address
const CONTACT_EMAIL = "povertypixels@gmail.com";

const SECTIONS = [
  {
    title: "What is stored",
    body: "Your name, email address, profile photo link, role, and the times of your first and latest sign-in.",
  },
  {
    title: "Blocked accounts",
    body: "If your email is outside the allowed domain, you are signed out and no profile is saved in the database. Firebase Authentication still keeps a basic record of the sign-in attempt.",
  },
  {
    title: "Why",
    body: "To check that you may sign in, show your profile, and apply your role.",
  },
  {
    title: "Where and who can see it",
    body: "Data is handled by Google Firebase. The web app is hosted on Netlify. You can see your own profile, and administrators can see user profiles.",
  },
  {
    title: "Cookies and tracking",
    body: "This app uses no analytics or advertising. Firebase stores your session in your browser or device so you stay signed in.",
  },
  {
    title: "Deleting your data",
    body: `Email ${CONTACT_EMAIL} to have your account and profile removed.`,
  },
];

export default function Privacy() {
  const { session } = useAuth();

  return (
    <Card>
      <Text accessibilityRole="header" style={styles.title}>
        Privacy notice
      </Text>
      <Text style={styles.text}>This is an assignment demo.</Text>

      {SECTIONS.map((section) => (
        <Text key={section.title} style={styles.text}>
          <Text style={styles.heading}>{section.title}: </Text>
          {section.body}
        </Text>
      ))}

      <Link href={session.status === "signedIn" ? "/dashboard" : "/"} style={styles.link}>
        Back
      </Link>
    </Card>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.text, fontSize: 24, fontWeight: "700" },
  heading: { color: colors.text, fontWeight: "600" },
  text: { color: colors.muted, fontSize: 15, lineHeight: 22 },
  link: { color: colors.primary, fontSize: 15, textDecorationLine: "underline" },
});
