import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ScheduleSuggestionScreen({ navigation }) {
    // Mock data - dữ liệu gợi ý giả lập
    const [suggestions, setSuggestions] = useState([
        { id: "1", time: "08:00 - 09:00", reason: "Thời gian trống buổi sáng, bạn thường làm việc hiệu quả." },
        { id: "2", time: "14:00 - 15:00", reason: "Khoảng giữa buổi chiều phù hợp cho công việc cần tập trung." },
        { id: "3", time: "19:00 - 20:00", reason: "Buổi tối rảnh rỗi, ít bị gián đoạn." },
    ]);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={26} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Gợi ý lịch trình</Text>
            </View>

            <FlatList
                data={suggestions}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.time}>{item.time}</Text>
                        <Text style={styles.reason}>{item.reason}</Text>
                    </View>
                )}
            />

            <TouchableOpacity
                style={styles.button}
                onPress={() => alert("Đã chọn khung giờ gợi ý!")}
            >
                <Text style={styles.buttonText}>Chọn khung giờ này</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f4f6f8", padding: 20 },
    header: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
    headerTitle: { fontSize: 20, fontWeight: "bold", marginLeft: 10 },
    card: {
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 15,
        marginBottom: 15,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    time: { fontSize: 18, fontWeight: "bold", color: "#333" },
    reason: { marginTop: 5, color: "#555" },
    button: {
        backgroundColor: "#007AFF",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 10,
    },
    buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
