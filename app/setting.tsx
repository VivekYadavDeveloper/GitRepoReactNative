import React, { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

const Setting = () => {
  const [username, setUserName] = useState("");
  const [randomRepoName, setRandomRepoName] = useState("");

  const fetchRepos = () => {
    console.log("Fetch Repose Working");
    fetch(`https://api.github.com/users/${username}/repos`)
      .then((response) => response.json())
      .then((data) =>
        setRandomRepoName(data[Math.floor(Math.random() * data.length)].name)
      )
      .catch((error) => console.log(error));
  };

  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 25, fontWeight: "bold" }}>Lalti Yadav</Text>

      <TextInput
        value={username}
        onChangeText={setUserName}
        placeholder="Enter your github username"
        style={styles.input}
      />
      <Button onPress={fetchRepos} title="Fetch Repo"></Button>
      <Text>{randomRepoName}</Text>
    </View>
  );
};

export default Setting;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    width: "80%",
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    marginBottom: 10,
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
  },
});
