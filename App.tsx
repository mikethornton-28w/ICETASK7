import React, {useState} from "react"
import { Text, View, TouchableOpacity, Image, StyleSheet } from 'react-native';

import MainScreen1 from "./assets/Main Screen.jpg";
import SecondaryScreen1 from "./assets/Secondary screen.jpg";
import LastScreen1 from "./assets/Last Screen.jpg"; 

const onboardingData = [
{
  id: 1,
    title: "Welcome to Loop",
    subtitle: "Discover events, meet people, and explore your city.",
    image: MainScreen1
  },
  {
    id: 2,
    title: "Find What Matters to You",
    subtitle: "From concerts to coffee meetups—Loop brings your city to life.",
    image: SecondaryScreen1
  },
  {
    id: 3,
    title: "Ready to Join the Loop?",
    subtitle: "Your journey starts here. Connect with your city like never before.",
    image: LastScreen1
  },
];

export default function App() {
  const [index, setIndex] = useState(0);
  const current = onboardingData[index];

  const handleNext = () => {
    if (index < onboardingData.length - 1) {
      setIndex(index + 1);
    }
  };

const isLast = index === onboardingData.length - 1;

const handleSkip = () => {
  setIndex(onboardingData.length - 1);
}

  return (
    <View style={styles.container}>
 

      
{/* Progress Dots */}
      <View style={styles.dots}>
        {onboardingData.map((_, i) => (
          <View
            key={i}
            style={[styles.dot, i === index && styles.activeDot]}
          />
        ))}
      </View>

{/* Illustration */}

<Image source={onboardingData[index].image} style={styles.image} resizeMode="contain" />

      {/* Headline */}
      <Text style={styles.title}>{current.title}</Text>
      <Text style={styles.subtitle}>{current.subtitle}</Text>

{/* Navigation Buttons */}

{isLast ? (
        <View style={styles.finalButtons}>
          <TouchableOpacity style={styles.signUpButton}>
          <Text style={styles.signUpText}>Sign Up</Text>
          </TouchableOpacity>
          </View>
) : (
      <TouchableOpacity
        style={styles.button}
        onPress={handleNext}>
        <Text>Next</Text>
      
      </TouchableOpacity>
)}

      {/* Skip Button */}
      {!isLast &&(
   <TouchableOpacity style={styles.skipButton}
   onPress={handleSkip}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 20,
  },
  dots: {
    flexDirection: "row",
    marginBottom: 30,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#bbb",
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: "#FF6584",
    width: 12,
    height: 12,
  },
  skipButton:{
    position: "absolute",
    top: 800,
    right: 190,
    backgroundColor: "#1A3A8A", // light blue background
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  skipText:{
    color: "#4DA6FF",
    fontSize: 16,
    fontWeight: "600"
  },
  title:{
    fontSize: 28,
    fontWeight: "bold",
    color: "#1A3A8A",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle:{
    fontSize: 16,
    color: "#1A3A8A",
    textAlign: "center",
    marginBottom: 30,
  },
  button:{
    backgroundColor: "#1A3A8A",
    paddingVertical: 12,
    paddingHorizontal: 130,
    borderRadius: 30,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  finalButtons:{

  },
  signUpButton:{
    backgroundColor: "#1A3A8A",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 6,
    alignItems: "center",
  },
  signUpText:{
    color: "#000",
    fontSize: 16,
    fontWeight: "600",
  },
  image:{
    width: 280,
    height: 280,
    marginBottom: 30,
  }
});
