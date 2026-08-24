import { Text, View, StyleSheet, ScrollView } from "react-native";

export default function Index() {
  
  
  return (
    <ScrollView>
      <View>
        <Text style={styles.title}>Weather dashboard</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 30,
    textAlign: "center",
  }
})
