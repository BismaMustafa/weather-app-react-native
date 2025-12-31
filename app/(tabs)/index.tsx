// import React, { useState } from "react";
// import { View, Text, Button, StyleSheet } from "react-native";

// export default function ScoreCounterApp() {
//   const [player1Score, setPlayer1Score] = useState(0);
//   const [player2Score, setPlayer2Score] = useState(0);

//   const handlePlayer1Score = () => {
//     setPlayer1Score(player1Score + 1);
//   };

//   const handlePlayer2Score = () => {
//     setPlayer2Score(player2Score + 1);
//   };

//   const handleReset = () => {
//     setPlayer1Score(0);
//     setPlayer2Score(0);
//   };

//   const getLeader = () => {
//     if (player1Score > player2Score) {
//       return "Player 1";
//     } else if (player2Score > player1Score) {
//       return "Player 2";
//     } else {
//       return "It's a tie!";
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.header}>Score Counter</Text>
//       <View style={styles.scoreContainer}>
//         <View style={styles.playerContainer}>
//           <Text style={styles.playerName}>Player 1</Text>
//           <Text style={styles.score}>{player1Score}</Text>
//           <Button title="Score" onPress={handlePlayer1Score} />
//         </View>
//         <View style={styles.playerContainer}>
//           <Text style={styles.playerName}>Player 2</Text>
//           <Text style={styles.score}>{player2Score}</Text>
//           <Button title="Score" onPress={handlePlayer2Score} />
//         </View>
//       </View>
//       <Text style={styles.leader}>Leader: {getLeader()}</Text>
//       <Button title="Reset" onPress={handleReset} />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "#f5f5f5",
//   },
//   header: {
//     fontSize: 30,
//     marginBottom: 20,
//   },
//   scoreContainer: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     width: 300,
//     marginBottom: 20,
//   },
//   playerContainer: {
//     alignItems: "center",
//   },
//   playerName: {
//     fontSize: 20,
//     marginBottom: 10,
//   },
//   score: {
//     fontSize: 30,
//     marginBottom: 10,
//   },
//   leader: {
//     fontSize: 20,
//     marginBottom: 20,
//   },
// });

// import React, { useState } from 'react';
// import { View, Text, TextInput, Button, FlatList, StyleSheet } from 'react-native';

// export default function App() {
//   const [input, setInput] = useState('');
//   const [items, setItems] = useState([]);

//   const addItem = () => {
//     if (input.trim() === '') return;
//     setItems((prevItems) => [
//       ...prevItems,
//       { id: Math.random().toString(), value: input },
//     ]);
//     setInput('');
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>📝 Add Items to List</Text>

//       <TextInput
//         style={styles.input}
//         placeholder="Enter something..."
//         value={input}
//         onChangeText={(text) => setInput(text)}
//       />

//       <View style={styles.buttonContainer}>
//         <Button title="Add to List" onPress={addItem} />
//       </View>

//       <FlatList
//         data={items}
//         keyExtractor={(item) => item.id}
//         renderItem={({ item }) => (
//           <Text style={styles.listItem}>• {item.value}</Text>
//         )}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     marginTop: 50,
//     backgroundColor: '#fff',
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 10,
//   },
//   input: {
//     borderColor: 'gray',
//     borderWidth: 1,
//     padding: 10,
//     marginBottom: 10,
//     borderRadius: 5,
//   },
//   buttonContainer: {
//     marginBottom: 20,
//   },
//   listItem: {
//     fontSize: 18,
//     paddingVertical: 5,
//   },
// });

// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   Button,
//   FlatList,
//   StyleSheet,
//   Image,
//   TouchableOpacity,
// } from "react-native";
// import Icon from "react-native-vector-icons/MaterialIcons"; // ✅ icon import

// export default function App() {
//   const [input, setInput] = useState("");
//   const [imageUri, setImageUri] = useState("");
//   const [items, setItems] = useState([]);
//   const [editId, setEditId] = useState(null);

//   // ✅ Add new item
//   const addItem = () => {
//     if (input.trim() === "" || imageUri.trim() === "") return;

//     const newItem = {
//       id: Math.floor(Math.random() * 10000).toString(),
//       value: input,
//       image: imageUri,
//     };

//     setItems((prevItems) => [...prevItems, newItem]);
//     setInput("");
//     setImageUri("");
//   };

//   // ✅ Start update
//   const startUpdate = (id) => {
//     const selected = items.find((item) => item.id === id);
//     setInput(selected.value);
//     setImageUri(selected.image);
//     setEditId(id);
//   };

//   // ✅ Perform update
//   const updateItem = () => {
//     if (!editId) return;

//     setItems((prevItems) =>
//       prevItems.map((item) =>
//         item.id === editId ? { ...item, value: input, image: imageUri } : item
//       )
//     );

//     setEditId(null);
//     setInput("");
//     setImageUri("");
//   };

//   // ✅ Delete item
//   const deleteItem = (id) => {
//     setItems((prevItems) => prevItems.filter((item) => item.id !== id));
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>📝 Add / Update / Delete Items with Image + ID</Text>

//       <TextInput
//         style={styles.input}
//         placeholder="Enter item text..."
//         value={input}
//         onChangeText={setInput}
//       />

//       <TextInput
//         style={styles.input}
//         placeholder="Enter image URI..."
//         value={imageUri}
//         onChangeText={setImageUri}
//       />

//       {/* Add or Update Button */}
//       {editId ? (
//         <Button title="Update Item" onPress={updateItem} color="orange" />
//       ) : (
//         <Button title="Add to List" onPress={addItem} />
//       )}

//       {/* List */}
//       <FlatList
//         data={items}
//         keyExtractor={(item) => item.id}
//         renderItem={({ item }) => (
//           <View style={styles.listItem}>
//             <Image source={{ uri: item.image }} style={styles.image} />

//             <View style={{ flex: 1 }}>
//               <Text style={styles.text}>🆔 ID: {item.id}</Text>
//               <Text style={styles.text}>📦 {item.value}</Text>
//             </View>

//             <View style={styles.iconGroup}>
//               <TouchableOpacity onPress={() => startUpdate(item.id)}>
//                 <Icon name="edit" size={25} color="orange" />
//               </TouchableOpacity>

//               <TouchableOpacity onPress={() => deleteItem(item.id)}>
//                 <Icon name="delete" size={25} color="red" />
//               </TouchableOpacity>
//             </View>
//           </View>
//         )}
//       />
//     </View>
//   );
// }

// // 💅 Styles
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     marginTop: 50,
//     backgroundColor: "#fff",
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: "bold",
//     marginBottom: 10,
//   },
//   input: {
//     borderColor: "gray",
//     borderWidth: 1,
//     padding: 10,
//     marginBottom: 10,
//     borderRadius: 5,
//   },
//   listItem: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginVertical: 10,
//     backgroundColor: "#f9f9f9",
//     borderRadius: 8,
//     padding: 10,
//     elevation: 2,
//   },
//   image: {
//     width: 60,
//     height: 60,
//     borderRadius: 5,
//     marginRight: 10,
//   },
//   text: {
//     fontSize: 16,
//   },
//   iconGroup: {
//     flexDirection: "row",
//     gap: 15,
//     alignItems: "center",
//   },
// });

// import React from "react";
// import { View, Text, TouchableOpacity, Alert, StyleSheet } from "react-native";

// const App = () => {
//   let sum =0
//   return (
//     <View style={styles.container}>
//       <TouchableOpacity
//         style={styles.button}
//         onPress={() => Alert.alert("Button Pressed!")}
//       >
//         <Text style={styles.text}>Click Me</Text>
//       </TouchableOpacity>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   button: {
//     backgroundColor: "blue",
//     padding: 15,
//     borderRadius: 10,
//   },
//   text: {
//     color: "#fff",
//     fontSize: 18,
//     fontWeight: "bold",
//   },
// });

// export default App;

// SectionList with Temperature Filter
// import React, { useState } from "react";
// import { View, Text, SectionList, TextInput, StyleSheet } from "react-native";

// const DATA = [
//   {
//     province: "Punjab",
//     data: [
//       { name: "Lahore", temp: 32 },
//       { name: "Faisalabad", temp: 29 },
//       { name: "Multan", temp: 35 },
//       { name: "Rawalpindi", temp: 26 },
//     ],
//   },
//   {
//     province: "Sindh",
//     data: [
//       { name: "Karachi", temp: 31 },
//       { name: "Hyderabad", temp: 33 },
//       { name: "Sukkur", temp: 38 },
//     ],
//   },
//   {
//     province: "KPK",
//     data: [
//       { name: "Peshawar", temp: 28 },
//       { name: "Abbottabad", temp: 20 },
//       { name: "Mardan", temp: 27 },
//     ],
//   },
// ];

// export default function App() {
//   const [minTemp, setMinTemp] = useState("");
//   const [maxTemp, setMaxTemp] = useState("");

//   // Filter Logic (both min and max temp)
//   const filteredData = DATA.map((section) => ({
//     ...section,
//     data: section.data.filter((city) => {
//       const min = minTemp === "" ? -999 : parseInt(minTemp);
//       const max = maxTemp === "" ?  999 : parseInt(maxTemp);

//       return city.temp >= min && city.temp <= max;
//     }),
//   })).filter((section) => section.data.length > 0);

//   return (
//     <View style={styles.container}>

//       {/* 🔍 Temperature Range Inputs */}
//       <Text style={styles.label}>Filter Cities by Temperature Range:</Text>

//       <TextInput
//         style={styles.input}
//         placeholder="Minimum Temperature"
//         keyboardType="numeric"
//         value={minTemp}
//         onChangeText={setMinTemp}
//       />

//       <TextInput
//         style={styles.input}
//         placeholder="Maximum Temperature"
//         keyboardType="numeric"
//         value={maxTemp}
//         onChangeText={setMaxTemp}
//       />

//       <SectionList
//         sections={filteredData}
//         keyExtractor={(item, index) => item.name + index}

//         renderSectionHeader={({ section }) => (
//           <View style={styles.headerContainer}>
//             <Text style={styles.headerText}>{section.province}</Text>
//           </View>
//         )}

//         renderItem={({ item }) => (
//           <View style={styles.itemContainer}>
//             <Text style={styles.itemText}>
//               {item.name} - {item.temp}°C
//             </Text>
//           </View>
//         )}

//         ItemSeparatorComponent={() => <View style={styles.separator} />}
//         SectionSeparatorComponent={() => <View style={styles.sectionSeparator} />}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//   padding: 10,
//   marginTop: 20,
//   backgroundColor: "white",  // full white background
//   flex: 1                    // full screen cover
// },
//   label: { fontSize: 16, marginBottom: 8, fontWeight: "bold" },
//   input: {
//     borderWidth: 1,
//     borderColor: "#aaa",
//     padding: 10,
//     borderRadius: 5,
//     marginBottom: 10,
//   },
//   headerContainer: {
//     backgroundColor: "#e63946",
//     padding: 10,
//     borderRadius: 5,
//   },
//   headerText: { color: "white", fontSize: 18, fontWeight: "bold" },
//   itemContainer: { padding: 10, backgroundColor: "#f1f1f1", borderRadius: 5 },
//   itemText: { fontSize: 16 },
//   separator: { height: 8 },
//   sectionSeparator: { height: 15 },
// });

//Weather App
import { db } from "../firebaseConfig";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const API_KEY = "20b14f57cab46ea0258a6783d1e3003f";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  

  const router = useRouter();

  const saveToFirebase = async (data) => {
    if (db) {
      await addDoc(collection(db, "weatherHistory"), data);
    }
  };

  const getWeather = async () => {
    if (!city) return;
    setLoading(true);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();

      const weatherData = {
        city,
        temp: Math.round(data.main.temp),
        humidity: data.main.humidity,
        wind: data.wind.speed,
        condition: data.weather[0].main,
        description: data.weather[0].description,
        createdAt: serverTimestamp(),
      };

      setWeather(weatherData);
      await saveToFirebase(weatherData);
    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  };

  const getLocationWeather = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        alert("Permission denied");
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();

      const weatherData = {
        city: data.name,
        temp: Math.round(data.main.temp),
        humidity: data.main.humidity,
        wind: data.wind.speed,
        condition: data.weather[0].main,
        description: data.weather[0].description,
        createdAt: serverTimestamp(),
      };

      setWeather(weatherData);
      await saveToFirebase(weatherData);
    } catch (err) {
      console.log(err);
    }
  };

  const getIcon = () => {
    if (!weather) return;
    switch (weather.condition) {
      case "Clouds":
        return "https://cdn-icons-png.flaticon.com/512/1163/1163624.png";
      case "Rain":
        return "https://cdn-icons-png.flaticon.com/512/1163/1163657.png";
      case "Clear":
        return "https://cdn-icons-png.flaticon.com/512/869/869869.png";
      default:
        return "https://cdn-icons-png.flaticon.com/512/1146/1146869.png";
    }
  };

  const getAlertMessage = () => {
    if (!weather) return "";
    if (weather.temp >= 40) return "🔥 Heatwave Alert! Stay hydrated.";
    if (weather.condition === "Rain") return "☔ Rain Alert!";
    if (weather.condition === "Clear") return "☀️ Clear Sky!";
    return "🌦 Weather is normal.";
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={["#00feba", "#5b548a"]} style={styles.card}>

        {/* SEARCH */}
        <View style={styles.searchBox}>
          <View style={styles.searchRow}>
            <TextInput
              placeholder="Enter city name"
              style={styles.input}
              value={city}
              onChangeText={setCity}
            />
            <TouchableOpacity style={styles.btn} onPress={getWeather}>
              <Text>🔍</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={getLocationWeather} style={styles.locationBtn}>
            <Text style={styles.locationText}>📍 Use Current Location</Text>
          </TouchableOpacity>
        </View>

        {loading && <ActivityIndicator size="large" />}

        {weather && (
          <>
            <Image source={{ uri: getIcon() }} style={styles.icon} />
            <Text style={styles.temp}>{weather.temp}°C</Text>
            <Text>{getAlertMessage()}</Text>
            <Text style={styles.desc}>{weather.description}</Text>

            <View style={styles.details}>
              <View style={styles.col}>
                <Text style={styles.value}>{weather.humidity}%</Text>
                <Text>Humidity</Text>
              </View>
              <View style={styles.col}>
                <Text style={styles.value}>{weather.wind} km/h</Text>
                <Text>Wind</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.historyBtn}
              onPress={() => router.push("/history")}
            >
              <Text style={styles.historyText}>📜 View History</Text>
            </TouchableOpacity>
          </>
        )}

      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: 340,
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
  },
  searchBox: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 12,
    width: "100%",
    marginBottom: 15,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  input: {
    flex: 1,
    height: 45,
  },
  btn: {
    width: 40,
    alignItems: "center",
  },
  locationBtn: {
    marginTop: 8,
    alignItems: "center",
  },
  locationText: {
    fontWeight: "bold",
  },
  icon: {
    width: 150,
    height: 150,
    marginVertical: 10,
  },
  temp: {
    fontSize: 46,
    fontWeight: "bold",
  },
  desc: {
    marginBottom: 10,
    textTransform: "capitalize",
  },
  details: {
    flexDirection: "row",
    width: "100%",
    marginTop: 10,
  },
  col: {
    width: "50%",
    alignItems: "center",
  },
  value: {
    fontSize: 18,
    fontWeight: "bold",
  },
  historyBtn: {
    marginTop: 15,
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
  },
  historyText: {
    fontWeight: "bold",
  },
});
