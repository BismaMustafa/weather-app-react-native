import { View, Text, FlatList, StyleSheet } from "react-native";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { useEffect, useState } from "react";
import { LinearGradient } from "expo-linear-gradient";

const API_KEY = "20b14f57cab46ea0258a6783d1e3003f";

export default function History() {
  const [data, setData] = useState([]);

  // 🔹 Next Day Forecast Function
  const getNextDayForecast = async (city) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
      );
      const json = await res.json();

      // Tomorrow ka noon forecast
      const tomorrow = json.list.find(item =>
        item.dt_txt.includes("12:00:00")
      );

      return tomorrow ? Math.round(tomorrow.main.temp) : null;
    } catch (err) {
      return null;
    }
  };

  useEffect(() => {
    const fetchHistory = async () => {
      const q = query(
        collection(db, "weatherHistory"),
        orderBy("createdAt", "desc")
      );

      const snapshot = await getDocs(q);

      const updatedData = await Promise.all(
        snapshot.docs.map(async (doc) => {
          const item = doc.data();
          const nextDayTemp = await getNextDayForecast(item.city);
          return { ...item, nextDayTemp };
        })
      );

      setData(updatedData);
    };

    fetchHistory();
  }, []);

  return (
    <LinearGradient colors={["#00feba", "#5b548a"]} style={styles.container}>
      <Text style={styles.title}>📜 Weather History</Text>

      <FlatList
        data={data}
        keyExtractor={(_, i) => i.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.city}>{item.city}</Text>

            <View style={styles.row}>
              <Text style={styles.value}>🌡 {item.temp}°C</Text>
              <Text style={styles.value}>💧 {item.humidity}%</Text>
              <Text style={styles.value}>💨 {item.wind} km/h</Text>
            </View>

            <Text style={styles.desc}>{item.description}</Text>

            {item.nextDayTemp !== null && (
              <Text style={styles.forecast}>
                🌤 Tomorrow: {item.nextDayTemp}°C
              </Text>
            )}
          </View>
        )}
      />
    </LinearGradient>
  );
}

/* ---------------- STYLES ---------------- */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 15,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000",
    textAlign: "center",
    marginBottom: 15,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 12,
    elevation: 4,
  },

  city: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 6,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 6,
  },

  value: {
    fontSize: 14,
    fontWeight: "600",
  },

  desc: {
    fontSize: 13,
    color: "#555",
    textTransform: "capitalize",
    marginTop: 4,
  },

  forecast: {
    marginTop: 6,
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
  },
});
